import * as t from "drizzle-orm/pg-core"
import { createSelectSchema } from "drizzle-zod"
import { idColumn, IdPrefixes, timestampColumn } from "../../helpers"
import { workspaceIdColumn } from "../workspaces/models/workspace"
import { sql } from "drizzle-orm"

/**
 * One record per human the workspace deals with. Workspace-scoped, never shared
 * across workspaces. Authoritative for name, email and phone (M1.3-D14).
 * Title and role are per relationship, so they live elsewhere.
 */
export const person = t.pgTable(
  "people",
  {
    id: idColumn(IdPrefixes.person).notNull(),
    workspaceId: workspaceIdColumn(), // restrict
    name: t.text("name").notNull(),
    email: t.text("email"),
    phone: t.text("phone"), // normalized to E.164 by the validator
    createdAt: timestampColumn("created_at").defaultNow().notNull(),
    updatedAt: timestampColumn("updated_at")
      .defaultNow()
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [
    t.unique("people_id_workspace_id_unique").on(table.id, table.workspaceId),
    t.check(
      "people_email_check",
      sql`${table.email} IS NULL OR (${table.email} = lower(btrim(${table.email})) AND length(${table.email}) > 0)`
    ),
  ]
)

export const PersonSchema = createSelectSchema(person)
export type PersonRow = ReturnType<typeof PersonSchema.parse>
