import { router } from "../trpc"
import { clientsRouter } from "./clients"
import { workspaceRouter } from "./workspace"

export const appRouter = router({
  workspace: workspaceRouter,
  clients: clientsRouter,
})

export type AppRouter = typeof appRouter
