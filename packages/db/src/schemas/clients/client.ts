import * as t from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"
import { createSelectSchema } from "drizzle-zod"
import {
  idColumn,
  IdPrefixes,
  foreignKeyColumn,
  timestampColumn,
} from "../../helpers"
import { member } from "../workspaces/models/organization"
import { person } from "./person"
import { companyContact } from "./contact"
import {
  workspaceIdColumn,
  type AddressType,
} from "../workspaces/models/workspace"

/**
 * Rules that apply: X-D13, M1.1-D03, M1.2-D04 (docs/decisions.md).
 */

export const clientTypeEnum = t.pgEnum("client_types", [
  "individual",
  "company",
])

/**
 * A party: the counterparty of commitments. The ONLY table other resources
 * reference. Never deleted, only archived (X-D13). Type is immutable.
 */

export const client = t.pgTable(
  "clients",
  {
    id: idColumn(IdPrefixes.client).notNull(),
    workspaceId: workspaceIdColumn(), // restrict: clients outlive their workspace's commitments (X-D13)
    type: clientTypeEnum("type").notNull(),
    // the person's name, or the organization's. For an individual it is a
    // union of the person's first name and last name, synced by the service (M1.3-D15)
    name: t.text("name").notNull(),
    note: t.text("note"), // internal only, never in any client-facing view
    clientSince: t.date("client_since", { mode: "string" }), // when the relationship began, if before Figtree
    address: t.jsonb("address").$type<AddressType>(), // party address, snapshotted into commitments
    website: t.text("website"),
    createdBy: foreignKeyColumn("created_by").references(() => member.id, {
      onDelete: "set null",
    }), // audit only
    archivedAt: timestampColumn("archived_at"),
    createdAt: timestampColumn("created_at").defaultNow().notNull(),
    updatedAt: timestampColumn("updated_at")
      .defaultNow()
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [
    t.index("clients_workspace_id_name_idx").on(table.workspaceId, table.name),
    // targets for composite FKs (M1.1-T-01)
    t.unique("clients_id_workspace_id_unique").on(table.id, table.workspaceId),
    t
      .unique("clients_id_workspace_id_type_unique")
      .on(table.id, table.workspaceId, table.type),
  ]
)

/** Individual detail. The client IS the person: no contact record exists. */
export const clientIndividual = t.pgTable(
  "client_individuals",
  {
    clientId: foreignKeyColumn("client_id").primaryKey(),
    workspaceId: workspaceIdColumn(),
    // repeated on purpose: pinned by CHECK, enforced by the composite FK below
    type: clientTypeEnum("type").notNull().default("individual"),
    personId: foreignKeyColumn("person_id").notNull(), // fitstName, lastName, email, phone live there
  },
  (table) => [
    t
      .foreignKey({
        name: "client_individuals_client_fk",
        columns: [table.clientId, table.workspaceId, table.type],
        foreignColumns: [client.id, client.workspaceId, client.type],
      })
      .onDelete("cascade"),
    t
      .foreignKey({
        name: "client_individuals_person_fk",
        columns: [table.personId, table.workspaceId],
        foreignColumns: [person.id, person.workspaceId],
      })
      .onDelete("restrict"), // a referenced person is never deleted
    // a person is the individual client at most once
    t.unique("client_individuals_person_id_unique").on(table.personId),
    t.check("client_individuals_type_check", sql`${table.type} = 'individual'`),
  ]
)

/** Company detail: one contracting legal entity. Contacts attach here only. */
export const clientCompany = t.pgTable(
  "client_companies",
  {
    clientId: foreignKeyColumn("client_id").primaryKey(),
    workspaceId: workspaceIdColumn(),
    type: clientTypeEnum("type").notNull().default("company"),
    legalName: t.text("legal_name"), // as on the signed SOW, if different from name
    // default recipient, never authority (M1.3-D04). Must be one of THIS
    // company's active contacts; the service guarantees "active".
    mainContactId: foreignKeyColumn("main_contact_id"),
  },
  // The explicit return type breaks the type-inference loop with client_contacts
  (table): t.PgTableExtraConfigValue[] => [
    t
      .foreignKey({
        name: "client_companies_client_fk",
        columns: [table.clientId, table.workspaceId, table.type],
        foreignColumns: [client.id, client.workspaceId, client.type],
      })
      .onDelete("cascade"),
    // The main contact belongs to this company and workspace (NULL = none set).
    // NO ACTION, not restrict: deleting the client removes this row and its
    // contacts in one statement, and the check runs at the end of it.
    t
      .foreignKey({
        name: "client_companies_main_contact_fk",
        columns: [table.mainContactId, table.workspaceId, table.clientId],
        foreignColumns: [
          companyContact.id,
          companyContact.workspaceId,
          companyContact.clientId,
        ],
      })
      .onDelete("no action"),
    // target for client_contacts' composite FK
    t
      .unique("client_companies_client_id_workspace_id_unique")
      .on(table.clientId, table.workspaceId),
    t.check("client_companies_type_check", sql`${table.type} = 'company'`),
  ]
)

export const ClientSchema = createSelectSchema(client)
export const ClientIndividualSchema = createSelectSchema(clientIndividual)
export const ClientCompanySchema = createSelectSchema(clientCompany)

export type ClientType = (typeof clientTypeEnum.enumValues)[number]
export type ClientRow = ReturnType<typeof ClientSchema.parse>
