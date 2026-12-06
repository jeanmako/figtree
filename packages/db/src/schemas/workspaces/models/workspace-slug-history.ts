import { index, pgTable, text, timestamp } from "drizzle-orm/pg-core"
import { workspaceIdColumn } from "./workspace"

export const workspaceSlugHistory = pgTable(
  "workspace_slug_history",
  {
    slug: text("slug").primaryKey(), // a retired slug belongs to exactly one workspace
    workspaceId: workspaceIdColumn({ onDelete: "cascade" }),
    retiredAt: timestamp("retired_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [index("workspace_slug_history_workspace_idx").on(t.workspaceId)]
)
