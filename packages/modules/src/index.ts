import { createWorkspaceService } from "./workspace/services/workspace.service"
import { Deps } from "./shared/types"

export function createModules(deps: Deps) {
  const workspace = createWorkspaceService(deps)
  return { workspace }
}

export type Modules = ReturnType<typeof createModules>
