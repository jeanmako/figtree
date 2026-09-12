import Fastify from "fastify"
import { serverEnv } from "@figtree/shared/env/server"
import {
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod"
import fastifyCors from "@fastify/cors"
import authRoutes from "./routes/auth/route"

export async function buildServer() {
  const fastify = Fastify({
    logger: {
      level: serverEnv.NODE_ENV === "production" ? "info" : "debug",
    },
  }).withTypeProvider<ZodTypeProvider>()

  fastify.setValidatorCompiler(validatorCompiler)
  fastify.setSerializerCompiler(serializerCompiler)

  await fastify.register(fastifyCors, {
    origin: [serverEnv.CLIENT_ORIGIN],
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    credentials: true,
    maxAge: 86400,
  })

  await fastify.register(authRoutes, { prefix: "/api/auth" })

  return fastify
}
