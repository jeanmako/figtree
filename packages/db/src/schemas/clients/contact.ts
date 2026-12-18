import * as t from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"
import { createSelectSchema } from "drizzle-zod"
import {
  idColumn,
  IdPrefixes,
  foreignKeyColumn,
  timestampColumn,
} from "../../helpers"
import { person } from "./person"
import { company } from "./client"
import { workspaceIdColumn } from "../workspaces/models/workspace"

/**
 * The membership of a person in an organization client. Not a person itself.
 * Other resources reference this id (M1.2-D12).
 */
export const companyContact = t.pgTable(
  "company_contacts",
  {
    id: idColumn(IdPrefixes.contact).notNull(),
    workspaceId: workspaceIdColumn(),
    clientId: foreignKeyColumn("client_id").notNull(),
    personId: foreignKeyColumn("person_id").notNull(),
    title: t.text("title"), // The company contact's job title; snapshotted into approvals later
    isMainContact: t.boolean("is_mian_contact").default(false).notNull(),
    archivedAt: timestampColumn("archived_at"),
    createdAt: timestampColumn("created_at").defaultNow().notNull(),
    updatedAt: timestampColumn("updated_at")
      .defaultNow()
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [
    // contacts exist only inside companies, in the same workspace (D06)
    t
      .foreignKey({
        name: "company_contacts_company_fk",
        columns: [table.clientId, table.workspaceId],
        foreignColumns: [company.clientId, company.workspaceId],
      })
      .onDelete("cascade"), // an unreferenced client's memberships go with it (D11)
    t
      .foreignKey({
        name: "company_contacts_person_fk",
        columns: [table.personId, table.workspaceId],
        foreignColumns: [person.id, person.workspaceId],
      })
      .onDelete("restrict"),
    t.index("company_contacts_client_id_idx").on(table.clientId),
    t.index("company_contacts_person_id_idx").on(table.personId),
    // targets for composite FKs (main contact, later participants and approvals)
    t
      .unique("company_contacts_id_workspace_id_unique")
      .on(table.id, table.workspaceId),
    t
      .unique("company_contacts_id_workspace_id_client_id_unique")
      .on(table.id, table.workspaceId, table.clientId),
    // a person appears once per client while active
    t
      .uniqueIndex("company_contacts_client_person_idx")
      .on(table.clientId, table.personId)
      .where(sql`${table.archivedAt} IS NULL`),
    t.check(
      "contacts_main_contact_not_archived_check",
      sql`NOT (${table.isMainContact} AND ${table.archivedAt} IS NOT NULL)`
    ),
  ]
)

export const CompanyContactSchema = createSelectSchema(companyContact)
export type CompanyContactRow = ReturnType<typeof CompanyContactSchema.parse>
