import { pgTable } from "drizzle-orm/pg-core"
import {
  timestampColumn,
  idColumn,
  IdPrefixes,
  foreignKeyColumn,
} from "../../../helpers"
import { user } from "../../auth.schema"
import * as t from "drizzle-orm/pg-core"
import { createSelectSchema, createUpdateSchema } from "drizzle-zod"

export const organization = pgTable("organization", {
  id: idColumn(IdPrefixes.organization).notNull(),
  name: t.text("name").notNull(),
  slug: t.text("slug").unique(),
  logo: t.text("logo"),
  createdAt: timestampColumn("created_at").defaultNow().notNull(),
  metadata: t.text("metadata"),
})

export const member = pgTable("member", {
  id: idColumn(IdPrefixes.member).notNull(),
  organizationId: foreignKeyColumn("organization_id")
    .notNull()
    .references(() => organization.id, { onDelete: "cascade" }),
  userId: foreignKeyColumn("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  role: t.text("role").default("member").notNull(),
  createdAt: timestampColumn("created_at").defaultNow().notNull(),
})

export const invitation = pgTable("invitation", {
  id: idColumn(IdPrefixes.invitation).notNull(),
  organizationId: foreignKeyColumn("organization_id")
    .notNull()
    .references(() => organization.id, { onDelete: "cascade" }),
  email: t.text("email").notNull(),
  role: t.text("role"),
  status: t.text("status").default("pending").notNull(),
  expiresAt: timestampColumn("expires_at").notNull(),
  createdAt: timestampColumn("created_at").defaultNow().notNull(),
  inviterId: foreignKeyColumn("inviter_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
})

export const organizationRole = pgTable("organization_role", {
  id: idColumn(IdPrefixes.organizationRole).notNull(),
  organizationId: foreignKeyColumn("organization_id")
    .notNull()
    .references(() => organization.id, { onDelete: "cascade" }),
  role: t.text("role").notNull(),
  permission: t.text("permission").notNull(),
  createdAt: timestampColumn("created_at").defaultNow().notNull(),
  updatedAt: timestampColumn("updated_at")
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
})

export const OrganizationSchema = createSelectSchema(organization)
export const OrganizationUpdateSchema = createUpdateSchema(organization)
export const MemberSchema = createSelectSchema(member)
export const InvitationSchema = createSelectSchema(invitation)
export const OrganizationRoleSchema = createSelectSchema(organizationRole)

export type OrganizationResponse = ReturnType<typeof OrganizationSchema.parse>
export type MemberResponse = ReturnType<typeof MemberSchema.parse>
export type InvitationResponse = ReturnType<typeof InvitationSchema.parse>
export type OrganizationRoleResponse = ReturnType<
  typeof OrganizationRoleSchema.parse
>
