import type { Executor } from "@figtree/db"
import { createWorkspaceRepo } from "./workspace/repositories/workspace.repo"
import { createWorkspaceSlugRepo } from "./workspace/repositories/workspace-slug.repo"

export const createRepos = (db: Executor) => ({
  workspace: createWorkspaceRepo(db),
  slug: createWorkspaceSlugRepo(db),
})
export type Repos = ReturnType<typeof createRepos>
