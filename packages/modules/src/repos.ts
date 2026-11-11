import type { Executor } from "@figtree/db/types"
import { createWorkspaceRepo } from "./workspace/repositories/workspace.repo"

export const createRepos = (db: Executor) => ({
  workspace: createWorkspaceRepo(db),
})
export type Repos = ReturnType<typeof createRepos>
