import { Auth } from "@figtree/auth/types"
import type { Database } from "@figtree/db"
import type { WorkspaceResponse } from "@figtree/db/schemas"

export type Logger = { error: (obj: object, msg?: string) => void }

export type Actor = { userId: string; email: string; headers: Headers }

export type AuthApi<K extends keyof Auth["api"]> = { api: Pick<Auth["api"], K> }

export type WorkspaceActor = Actor & {
  workspaceId: string
  workspaceStatus: WorkspaceResponse["status"]
  role: string
  memberId: string
}

export type Deps = {
  db: Database
  auth: Auth
  logger: Logger
}
export type MaskedField = {
  isSet: boolean
  hint: string | null
}
