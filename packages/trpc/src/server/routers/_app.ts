import { procedure, router } from "../trpc"

type User = {
  id: string
  name: string
}

export const appRouter = router({
  userList: procedure.query(async () => {
    const users: User[] = [{ id: "1", name: "Jean" }]

    return users
  }),
})

export type AppRouter = typeof appRouter
