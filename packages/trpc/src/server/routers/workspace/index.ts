import { mergeRouters } from "../../trpc"
import { workspaceCoreRouter } from "./core.router"
import { workspaceSettingsRouter } from "./settings.router"
import { workspaceSlugRouter } from "./slug.router"

export const workspaceRouter = mergeRouters(
  workspaceCoreRouter,
  workspaceSettingsRouter,
  workspaceSlugRouter
)
