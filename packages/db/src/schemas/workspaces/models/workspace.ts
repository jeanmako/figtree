import { CountryCode, countryCodeSchema } from "@figtree/location/countries"
import { CurrencyCode, currencyCodeSchema } from "@figtree/location/currencies"

import {
  timestampColumn,
  idColumn,
  IdPrefixes,
  foreignKeyColumn,
} from "../../../helpers"
import * as t from "drizzle-orm/pg-core"
import { member, organization } from "./organization"
import {
  createInsertSchema,
  createSelectSchema,
  createUpdateSchema,
} from "drizzle-zod"
import { sql } from "drizzle-orm"

export type AddressType = {
  address1: string
  address2?: string
  city: string
  province?: string
  postalCode?: string
  countryCode: CountryCode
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
  "new_business",
  "existing_business",
])

export const onboardingGoalEnum = t.pgEnum("onboarding_goals", [
  "prevent_scope_creep",
  "clarify_scope",
  "manage_change_requests",
  "protect_profitability",
  "track_commitments",
])

export const engagementModelEnum = t.pgEnum("engagement_models", [
  "fixed_scope",
  "time_and_materials",
  "retainer",
])

export const industryEnum = t.pgEnum("industry", [
  "software_development",
  "it_services",
  "design_creative",
  "marketing_advertising",
  "writing_content",
  "photography_video",
  "architecture",
  "interior_design",
  "engineering",
  "consulting",
  "accounting_bookkeeping",
  "legal_services",
  "event_planning",
  "virtual_assistance",
  "coaching_training",
  "other",
])

// TODO: The rest of the workspace schema will be added here later as we go and lock down the necessary configurations and defaults.

export const workspace = t.pgTable(
  "workspaces",
  {
    id: foreignKeyColumn("id")
      .primaryKey()
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    status: workspaceStatusEnum("status").default("active").notNull(),
    accountOwnerId: foreignKeyColumn("account_owner_id")
      .notNull()
      .references(() => member.id),
    timezone: t.text("timezone").default("UTC").notNull(),
    countryCode: t
      .text("country_code")
      .$type<CountryCode>()
      .default("US")
      .notNull(),
    currencyCode: t
      .text("currency_code")
      .$type<CurrencyCode>()
      .default("USD")
      .notNull(),
    fiscalYearStartMonth: t.smallint("fiscal_year_start_month"),
    industry: industryEnum("industry").notNull(),
    businessStage: businessStageEnum("business_stage")
      .default("new_business")
      .notNull(),
    goals: onboardingGoalEnum("goals").array().notNull().default([]),
    engagementModel: engagementModelEnum("engagement_model")
      .array()
      .notNull()
      .default([]),
    contactEmail: t.text("contact_email").notNull(), // The public-facing contact email address for the workspace. Clients will use this email to communicate with the workspace.
    email: t.text("email").notNull(), // The workspace owner's email address. Figtree will use this email address to communicate with the workspace owner.
    phone: t.text("phone"),
    website: t.text("website"),
    description: t.text("description"),
    address: t.jsonb("address").$type<AddressType>(),
    setupRequired: t.boolean("setup_required").default(true).notNull(), // Whether the workspace has completed the initial setup process.
    createdAt: timestampColumn("created_at").defaultNow().notNull(),
    updatedAt: timestampColumn("updated_at")
      .defaultNow()
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
    archivedAt: timestampColumn("archived_at"),
    metadata: t.jsonb(), // Additional data such as reason they chose Figtree, how they heard about us, etc. This is for internal use only and will not be shared with clients.
  },
  (table) => [
    t.index("workspaces_account_owner_id_idx").on(table.accountOwnerId),
    t.check(
      "workspaces_country_code_check",
      sql`${table.countryCode} ~ '^[A-Z]{2}$'`
    ),
    t.check(
      "workspaces_currency_code_check",
      sql`${table.currencyCode} ~ '^[A-Z]{3}$'`
    ),
    t.check(
      "workspaces_fiscal_month_check",
      sql`${table.fiscalYearStartMonth} IS NULL OR ${table.fiscalYearStartMonth} BETWEEN 1 AND 12`
    ),
    t.check(
      "workspaces_archived_consistency_check",
      sql`(${table.status} = 'archived') = (${table.archivedAt} IS NOT NULL)`
    ),
  ]
)

/** Every workspace-owned table declares its tenant FK through this.
 *  Default is restrict: commitment-bearing data must never vanish with its
 *  workspace. Settings-type tables opt in to cascade explicitly. */

export const workspaceIdColumn = (opts?: {
  onDelete?: "cascade" | "restrict"
}) =>
  foreignKeyColumn("workspace_id")
    .notNull()
    .references(() => workspace.id, { onDelete: opts?.onDelete ?? "restrict" })

export const businessEntity = t.pgTable(
  "business_entities",
  {
    id: idColumn(IdPrefixes.businessEntity).notNull(),
    workspaceId: workspaceIdColumn({ onDelete: "cascade" }),
    businessType: t.text("business_type").notNull(), // The type of business entity (e.g., LLC, Corporation, Sole Proprietorship, etc.)
    legalName: t.text("legal_name").notNull(),
    primary: t.boolean("primary").default(false).notNull(),
    archived: t.boolean("archived").default(false).notNull(),
    address: t.jsonb("address").$type<AddressType>().notNull(),
    registrationNumber: t.text("registration_number"), // For now
    taxRegistrationNumber: t.text("tax_registration_number"),
    createdAt: timestampColumn("created_at").defaultNow().notNull(),
    updatedAt: timestampColumn("updated_at")
      .defaultNow()
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [
    t.index("business_entities_workspace_id_idx").on(table.workspaceId),

    t
      .uniqueIndex("business_entities_one_primary_idx")
      .on(table.workspaceId)
      .where(sql`${table.primary} AND NOT ${table.archived}`),

    t
      .uniqueIndex("business_entities_registration_number_idx")
      .on(table.workspaceId, table.registrationNumber)
      .where(
        sql`${table.registrationNumber} IS NOT NULL AND NOT ${table.archived}`
      ),
    t
      .uniqueIndex("business_entities_tax_registration_number_idx")
      .on(table.workspaceId, table.taxRegistrationNumber)
      .where(
        sql`${table.taxRegistrationNumber} IS NOT NULL AND NOT ${table.archived}`
      ),

    t.check(
      "business_entities_primary_not_archived_check",
      sql`NOT (${table.primary} AND ${table.archived})`
    ),
  ]
)

export const workspacePolicy = t.pgTable(
  "workspace_policies",
  {
    id: idColumn(IdPrefixes.policy).notNull(),
    workspaceId: workspaceIdColumn({ onDelete: "cascade" }),
    title: t.text("title").notNull(),
    url: t.text("url"), // The public URL of the policy, if applicable.
    type: policyTypeEnum("type").notNull(),
    body: t.jsonb("body").notNull(), // The content of the policy in JSON format.
    createdAt: timestampColumn("created_at").defaultNow().notNull(),
    updatedAt: timestampColumn("updated_at")
      .defaultNow()
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [
    t.index("workspace_policies_workspaceId_idx").on(table.workspaceId),
    t.index("workspace_policies_type_idx").on(table.type),
  ]
)

export const WorkspaceSchema = createSelectSchema(workspace)
export const WorkspaceCreateSchema = createInsertSchema(workspace).extend({
  countryCode: countryCodeSchema,
  currencyCode: currencyCodeSchema,
})
export const WorkspaceUpdateSchema = createUpdateSchema(workspace)
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  })
  .extend({
    countryCode: countryCodeSchema,
    currencyCode: currencyCodeSchema,
  })
export const BusinessEntitySchema = createSelectSchema(businessEntity)
export const WorkspacePolicySchema = createSelectSchema(workspacePolicy)

export type WorkspaceResponse = ReturnType<typeof WorkspaceSchema.parse>
export type WorkspaceCreateInput = ReturnType<
  typeof WorkspaceCreateSchema.parse
>
export type WorkspaceUpdateInput = ReturnType<
  typeof WorkspaceUpdateSchema.parse
>
export type BusinessEntityResponse = ReturnType<
  typeof BusinessEntitySchema.parse
>
export type WorkspacePolicyResponse = ReturnType<
  typeof WorkspacePolicySchema.parse
>
