import type { Executor } from "@figtree/db"
import { createWorkspaceRepo } from "./workspace/repositories/workspace.repo"
import { createWorkspaceSlugRepo } from "./workspace/repositories/workspace-slug.repo"
import { createPersonRepo } from "./clients/repositories/person.repo"
import { createClientRepo } from "./clients/repositories/client.repo"
import { createCompanyContactRepo } from "./clients/repositories/company-contact.repo"

export const createRepos = (db: Executor) => ({
  workspace: createWorkspaceRepo(db),
  slug: createWorkspaceSlugRepo(db),
  people: createPersonRepo(db),
  clients: createClientRepo(db),
  companyContacts: createCompanyContactRepo(db),
})
export type Repos = ReturnType<typeof createRepos>
