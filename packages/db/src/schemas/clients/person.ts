import * as t from "drizzle-orm/pg-core"
import { createSelectSchema } from "drizzle-zod"
import { idColumn, IdPrefixes, timestampColumn } from "../../helpers"
import { workspaceIdColumn } from "../workspaces/models/workspace"
import { sql } from "drizzle-orm"

/**
 * One record per human the workspace deals with. Workspace-scoped, never shared
 * across workspaces. Authoritative for name, email and phone.
 * Title and role are per relationship, so they live on company_contacts and,
 * later, on commitment participants.
 */
export const person = t.pgTable(
  "people",
  {
    id: idColumn(IdPrefixes.person).notNull(),
    workspaceId: workspaceIdColumn(), // restrict
    firstName: t.text("first_name").notNull(),
    lastName: t.text("last_name"),
    email: t.text("email"),
    phone: t.text("phone"), // normalized to E.164 by the validator
    /**
     * Language in which the client will receive notifications and portal/tokenized links locale.
     * Useful when the relationship is across countries (e.g. A US-based agency with a Dutch/French client).
     */
    locale: t.text(),
    createdAt: timestampColumn("created_at").defaultNow().notNull(),
    updatedAt: timestampColumn("updated_at")
      .defaultNow()
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [
    // target for composite FKs (M1.1-T-01)
    t.unique("people_id_workspace_id_unique").on(table.id, table.workspaceId),
    // matching is by normalized email only: one person per email per workspace
    t
      .uniqueIndex("people_workspace_email_idx")
      .on(table.workspaceId, table.email)
      .where(sql`${table.email} IS NOT NULL`),
  ]
)

export const PersonSchema = createSelectSchema(person)
export type PersonRow = ReturnType<typeof PersonSchema.parse>
