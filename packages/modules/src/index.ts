import { createWorkspaceService } from "./workspace/services/workspace.service"
import { Deps as ModulesDeps } from "./shared/types"
import { createWorkspaceSlugService } from "./workspace/services/workspace-slug.service"
import { createWorkspaceSettingsService } from "./workspace/services/workspace-settings.service"
import { createPersonService } from "./clients/services/person.service"
import { createClientService } from "./clients/services/client.service"
import { createCompanyContactService } from "./clients/services/company-contact.service"

export function createModules({ db, auth, logger }: ModulesDeps) {
  const slugs = createWorkspaceSlugService({ db, auth })
  const workspace = createWorkspaceService({ db, logger, auth, slugs })
  const workspaceSettings = createWorkspaceSettingsService({ db, auth })
  const person = createPersonService({ db })
  const client = createClientService({ db, person })
  const companyContact = createCompanyContactService({ db, person })

  return { workspace, workspaceSettings, slugs, person, client, companyContact }
}

export type Modules = ReturnType<typeof createModules>
