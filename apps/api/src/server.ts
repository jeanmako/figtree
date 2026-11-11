import Fastify from "fastify"

import { createDb } from "@figtree/db"
import { createAuth } from "@figtree/auth/auth"
import { createModules } from "@figtree/modules"

import {
  AppRouter,
  appRouter,
  createContextFactory,
} from "@figtree/trpc/server"
import {
  fastifyTRPCPlugin,
  FastifyTRPCPluginOptions,
} from "@trpc/server/adapters/fastify"
import authRoutes from "./routes/auth/route"

export async function buildServer() {
  const app = Fastify({ logger: true })

  // 1. Infrastructure
  const { db, pool } = createDb(process.env.DATABASE_URL!)

  // 2. Authentication
  const auth = createAuth({
    db,
    appUrl: process.env.CLIENT_ORIGIN!,
    isProduction: process.env.NODE_ENV === "production",
    githubClientId: process.env.GITHUB_CLIENT_ID!,
    githubClientSecret: process.env.GITHUB_CLIENT_SECRET!,
    googleClientId: process.env.GOOGLE_CLIENT_ID!,
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  })

  // 3. Application modules
  const modules = createModules({
    db,
    auth,
    logger: app.log,
  })

  // 4. Transport
  await app.register(fastifyTRPCPlugin, {
    prefix: "/trpc",
    trpcOptions: {
      router: appRouter,
      createContext: createContextFactory({ auth, modules }),
      onError: ({ path, error }) => {
        if (error.code === "INTERNAL_SERVER_ERROR") {
          app.log.error({ err: error, path }, "trpc error")
        }
      },
    } satisfies FastifyTRPCPluginOptions<AppRouter>["trpcOptions"],
  })

  await app.register(authRoutes, {
    prefix: "/api/auth",
    auth,
  })

  // 5. Resource cleanup
  app.addHook("onClose", async () => {
    await pool.end()
  })

  return app
}
