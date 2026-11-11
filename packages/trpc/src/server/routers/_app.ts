import { procedure, router } from "../trpc"
import { workspaceRouter } from "./workspace"
type User = {
  id: string
  name: string
}

export const appRouter = router({
  workspace: workspaceRouter,
  userList: procedure.query(async () => {
    const users: User[] = [{ id: "1", name: "Jean" }]

    return users
  }),
})

export type AppRouter = typeof appRouter
