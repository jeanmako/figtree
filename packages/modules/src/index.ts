import { createWorkspaceService } from "./workspace/services/workspace.service"
import { Deps as ModulesDeps } from "./shared/types"
import { createWorkspaceSlugService } from "./workspace/services/workspace-slug.service"
import { createWorkspaceSettingsService } from "./workspace/services/workspace-settings.service"

export function createModules({ db, auth, logger }: ModulesDeps) {
  const slugs = createWorkspaceSlugService({ db, auth })
  const workspace = createWorkspaceService({ db, logger, auth, slugs })
  const workspaceSettings = createWorkspaceSettingsService({ db, auth })

  return { workspace, workspaceSettings, slugs }
}

export type Modules = ReturnType<typeof createModules>
