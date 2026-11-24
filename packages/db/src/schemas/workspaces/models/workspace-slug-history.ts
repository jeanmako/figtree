import { index, pgTable, text, timestamp } from "drizzle-orm/pg-core"
import { workspace } from "./workspace"
import { foreignKeyColumn } from "../../../helpers"

export const workspaceSlugHistory = pgTable(
  "workspace_slug_history",
  {
    slug: text("slug").primaryKey(), // a retired slug belongs to exactly one workspace
    workspaceId: foreignKeyColumn("workspace_id")
      .notNull()
      .references(() => workspace.id, { onDelete: "cascade" }),
    retiredAt: timestamp("retired_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [index("workspace_slug_history_workspace_idx").on(t.workspaceId)]
)
