import { pgTable } from "drizzle-orm/pg-core"
import { createSelectSchema } from "drizzle-zod"
import { relations } from "drizzle-orm"
import {
  timestampColumn,
  numericCasted,
  idColumn,
  IdPrefixes,
  foreignKeyColumn,
} from "../helpers"
import * as t from "drizzle-orm/pg-core"

export const userRole = t.pgEnum("user_role", ["user", "client", "admin"])

export const user = pgTable(
  "user",
  {
    id: idColumn(IdPrefixes.user),
    name: t.text("name").notNull(),
    email: t.varchar("email", { length: 255 }).notNull().unique(),
    emailVerified: t.boolean("email_verified").notNull(),
    image: t.text("image"),
    defaultWorkspaceSlug: t.text("default_workspace_slug"),
    twoFactorEnabled: t.boolean("two_factor_enabled"),
    role: userRole().default("user").notNull(),
    locale: t.text().default("en"),
    weekStartsOnMonday: t.boolean("week_starts_on_monday").default(false),
    timezone: t.text(),
    timezoneAutoSync: t.boolean("timezone_auto_sync").default(true),
    timeFormat: numericCasted("time_format").default(24),
    dateFormat: t.text("date_format"),
    banned: t.boolean("banned"),
    banReason: t.text("ban_reason"),
    banExpires: timestampColumn("ban_expires"),
    invalidSigninAttempts: t.integer("invalid_signin_attempts").default(0),
    lockedAt: timestampColumn("locked_at"),
    createdAt: timestampColumn("created_at").defaultNow().notNull(),
    updatedAt: timestampColumn("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
    deletedAt: timestampColumn("deleted_at"),
  },
  (table) => [
    t.index("user_email_idx").on(table.email),
    t.index("user_defaultWorkspace_idx").on(table.defaultWorkspaceSlug),
    t.index("user_banned_idx").on(table.banned),
  ]
)

export const session = pgTable(
  "session",
  {
    id: idColumn(IdPrefixes.session),
    userId: foreignKeyColumn("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    token: t.varchar("token", { length: 255 }).notNull().unique(),
    expiresAt: timestampColumn("expires_at"),
    ipAddress: t.text("ip_address"),
    userAgent: t.text("user_agent"),
    impersonatedBy: t.text("impersonated_by"),
    activeOrganizationId: t.text("active_organization_id"),
    createdAt: timestampColumn("created_at").defaultNow().notNull(),
    updatedAt: timestampColumn("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [t.index("session_userId_idx").on(table.userId)]
)

export const account = pgTable(
  "account",
  {
    id: idColumn(IdPrefixes.account),
    userId: foreignKeyColumn("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accountId: t.text("account_id").notNull(),
    providerId: t.text("provider_id").notNull(),
    accessToken: t.text("access_token"),
    refreshToken: t.text("refresh_token"),
    accessTokenExpiresAt: timestampColumn("access_token_expires_at"),
    refreshTokenExpiresAt: timestampColumn("refresh_token_expires_at"),
    scope: t.text("scope"),
    idToken: t.text("id_token"),
    password: t.text("password"),
    createdAt: timestampColumn("created_at").defaultNow().notNull(),
    updatedAt: timestampColumn("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [t.index("account_userId_idx").on(table.userId)]
)

export const verification = pgTable(
  "verification",
  {
    id: idColumn(IdPrefixes.verification),
    identifier: t.text("identifier").notNull(),
    value: t.text("value").notNull(),
    expiresAt: timestampColumn("expires_at").notNull(),
    createdAt: timestampColumn("created_at").defaultNow().notNull(),
    updatedAt: timestampColumn("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [t.index("verification_identifier_idx").on(table.identifier)]
)

export const twoFactor = pgTable("two_factor", {
  id: idColumn(IdPrefixes.twoFactor),
  userId: foreignKeyColumn("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  secret: t.text("secret").notNull(),
  backupCodes: t.text("backup_codes").notNull(),
  verified: t.boolean("verified").notNull(),
  failedVerificationCount: t.integer("failed_verification_count").notNull(),
  lockedUntil: timestampColumn("locked_until"),
})

export const userRelations = relations(user, ({ many }) => ({
  sessions: many(session),
  accounts: many(account),
  twoFactors: many(twoFactor),
}))

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}))

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
}))

export const twoFactorRelations = relations(twoFactor, ({ one }) => ({
  user: one(user, {
    fields: [twoFactor.userId],
    references: [user.id],
  }),
}))

export const UserSchema = createSelectSchema(user)

export type UserResponse = ReturnType<typeof UserSchema.parse>
