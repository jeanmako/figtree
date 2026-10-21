import { pgTable } from "drizzle-orm/pg-core"

import {
  timestampColumn,
  idColumn,
  IdPrefixes,
  foreignKeyColumn,
} from "../../../helpers"
import * as t from "drizzle-orm/pg-core"
import { member, organization } from "./organization"
import { createSelectSchema } from "drizzle-zod"

type addressType = {
  address1?: string
  address2?: string
  city?: string
  province?: string
  zip?: string
  country?: string
}

export const workspaceStatusEnum = t.pgEnum("workspace_statuses", [
  "active",
  "archived",
])

export const policyTypeEnum = t.pgEnum("policy_types", [
  "service_terms",
  "payment_terms",
  "cancelation_termination",
  "refund",
  "intellectual_property",
  "confidentiality",
  "dispute_resolution",
  "data_retention",
  "portfolio_publicity",
  "other",
])

export const businessStageEnum = t.pgEnum("business_stages", [
  "starting_new_business",
  "existing_business",
  "new_business_line",
])

export const onboardingGoalEnum = t.pgEnum("onboarding_goals", [
  "prevent_scope_creep",
  "clarify_scope",
  "manage_change_requests",
  "protect_profitability",
  "protect_timelines",
  "track_commitments",
  "other",
])

export const deliveryModelEnum = t.pgEnum("delivery_models", [
  "fixed_scope",
  "time_and_materials",
  "retainer",
])

// TODO: The rest of the workspace schema will be added here later as we go and lock down the necessary configurations and defaults.

export const workspace = pgTable(
  "workspaces",
  {
    id: foreignKeyColumn("id")
      .primaryKey()
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    status: workspaceStatusEnum("status").default("active").notNull(),
    accountOwnerId: foreignKeyColumn("account_owner_id")
      .notNull()
      .references(() => member.id, { onDelete: "cascade" }),
    timezone: t.text("timezone").default("UTC").notNull(),
    currencyCode: t.text("currency_code").default("usd").notNull(),
    countryCode: t.text("country_code").default("US").notNull(),
    fiscalYearStartMonth: t.smallint("fiscal_year_start_month"),
    businessStage: businessStageEnum("business_stage")
      .default("starting_new_business")
      .notNull(),
    goals: onboardingGoalEnum("goals").array().notNull().default([]),
    deliveryModel: deliveryModelEnum("delivery_model")
      .array()
      .notNull()
      .default([]),
    contactEmail: t.text("contact_email").notNull(), // The public-facing contact email address for the workspace. Clients will use this email to communicate with the workspace.
    email: t.text("email").notNull(), // The workspace owner's email address. Figtree will use this email address to communicate with the workspace owner.
    phone: t.text("phone"),
    website: t.text("website"),
    description: t.text("description"),
    address: t.jsonb("address").$type<addressType>().notNull(),
    setupRequired: t.boolean("setup_required").default(true).notNull(), // Whether the workspace has completed the initial setup process.
    createdAt: timestampColumn("created_at").defaultNow().notNull(),
    updatedAt: timestampColumn("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
    archivedAt: timestampColumn("archived_at"),
    metadata: t.jsonb(), // Additional data such as reason they chose Figtree, how they heard about us, etc. This is for internal use only and will not be shared with clients.
  },
  (table) => [
    t.index("workspaces_status_idx").on(table.status),
    t.index("workspaces_accountOwnerId_idx").on(table.accountOwnerId),
    t.index("workspaces_currencyCode_idx").on(table.currencyCode),
    t.index("workspaces_countryCode_idx").on(table.countryCode),
    t.index("workspaces_setupRequired_idx").on(table.setupRequired),
    t.index("workspaces_archivedAt_idx").on(table.archivedAt),
  ]
)

export const workspaceServiceType = pgTable(
  "workspace_service_type",
  {
    workspaceId: foreignKeyColumn("workspace_id")
      .notNull()
      .references(() => workspace.id, { onDelete: "cascade" }),
    serviceType: t.text("service_type").notNull(),
    primary: t.boolean("primary").default(false).notNull(),
  },
  (table) => [
    t.index("workspace_service_type_workspaceId_idx").on(table.serviceType),
    t.index("workspace_service_type_primary_idx").on(table.primary),
    t
      .unique("workspace_service_type_unique_idx")
      .on(table.workspaceId, table.serviceType),
    t
      .unique("workspace_primary_unique_idx")
      .on(table.workspaceId, table.primary),
    t.primaryKey({ columns: [table.workspaceId, table.serviceType] }),
  ]
)

export const businessEntity = pgTable(
  "business_entities",
  {
    id: idColumn(IdPrefixes.businessEntity).notNull(),
    workspaceId: foreignKeyColumn("workspace_id")
      .notNull()
      .references(() => workspace.id, { onDelete: "cascade" }),
    businessType: t.text("business_type").notNull(), // The type of business entity (e.g., LLC, Corporation, Sole Proprietorship, etc.)
    legalName: t.text("legal_name").notNull(),
    primary: t.boolean("primary").default(false).notNull(),
    archived: t.boolean("archived").default(false).notNull(),
    address: t.jsonb("address").$type<addressType>().notNull(),
    registrationNumber: t.text("registration_number").unique(), // For now
    taxRegistrationNumber: t.text("tax_registration_number").unique(),
    createdAt: timestampColumn("created_at").defaultNow().notNull(),
    updatedAt: timestampColumn("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [
    t.index("business_entities_workspaceId_idx").on(table.workspaceId),
    t.index("business_entities_primary_idx").on(table.primary),
    t.index("business_entities_archived_idx").on(table.archived),
    t.index("business_entities_businessType_idx").on(table.businessType),
    t
      .unique("business_entities_unique_idx")
      .on(table.workspaceId, table.primary),
  ]
)

export const workspacePolicy = pgTable(
  "workspace_policies",
  {
    id: idColumn(IdPrefixes.policy).notNull(),
    workspaceId: foreignKeyColumn("workspace_id")
      .notNull()
      .references(() => workspace.id, { onDelete: "cascade" }),
    title: t.text("title").notNull(),
    url: t.text("url"), // The public URL of the policy, if applicable.
    type: policyTypeEnum("type").notNull(),
    body: t.jsonb("body").notNull(), // The content of the policy in JSON format.
    createdAt: timestampColumn("created_at").defaultNow().notNull(),
    updatedAt: timestampColumn("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [
    t.index("workspace_policies_workspaceId_idx").on(table.workspaceId),
    t.index("workspace_policies_type_idx").on(table.type),
  ]
)

export const WorkspaceSchema = createSelectSchema(workspace)
export const WorkspaceServiceTypeSchema =
  createSelectSchema(workspaceServiceType)
export const BusinessEntitySchema = createSelectSchema(businessEntity)
export const WorkspacePolicySchema = createSelectSchema(workspacePolicy)

export type WorkspaceResponse = ReturnType<typeof WorkspaceSchema.parse>
export type WorkspaceServiceTypeResponse = ReturnType<
  typeof WorkspaceServiceTypeSchema.parse
>
export type BusinessEntityResponse = ReturnType<
  typeof BusinessEntitySchema.parse
>
export type WorkspacePolicyResponse = ReturnType<
  typeof WorkspacePolicySchema.parse
>
