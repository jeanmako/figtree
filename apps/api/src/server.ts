import Fastify from "fastify"
import { serverEnv } from "@figtree/shared/env/server"
import {
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod"
import {
  fastifyTRPCPlugin,
  FastifyTRPCPluginOptions,
} from "@trpc/server/adapters/fastify"
import { appRouter, createContext, type AppRouter } from "@figtree/trpc/server"
import { fromNodeHeaders } from "better-auth/node"
import authRoutes from "./routes/auth/route"

export async function buildServer() {
  const fastify = Fastify({
    logger: {
      level: serverEnv.NODE_ENV === "production" ? "info" : "debug",
    },
    trustProxy: true,
    routerOptions: { maxParamLength: 5000 }, // batched GET queries put inputs in the URL
  }).withTypeProvider<ZodTypeProvider>()

  fastify.setValidatorCompiler(validatorCompiler)
  fastify.setSerializerCompiler(serializerCompiler)

  fastify.get("/health", async () => ({ ok: true }))

  await fastify.register(fastifyTRPCPlugin, {
    prefix: "/trpc",
    trpcOptions: {
      router: appRouter,
      createContext: ({ req }) =>
        createContext({ headers: fromNodeHeaders(req.headers), ip: req.ip }),
      onError({ path, type, error }) {
        if (error.code === "INTERNAL_SERVER_ERROR") {
          fastify.log.error(
            { path, type, err: error.cause ?? error },
            "tRPC internal error"
          )
          // captureException(error.cause ?? error)
        }
      },
    } satisfies FastifyTRPCPluginOptions<AppRouter>["trpcOptions"],
  })

  await fastify.register(authRoutes, { prefix: "/api/auth" })

  return fastify
}
/*
 await fastify.register(fastifyCors, {
    origin: [serverEnv.CLIENT_ORIGIN],
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    credentials: true,
    maxAge: 86400,
  })

*/
