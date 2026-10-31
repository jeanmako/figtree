import z from "zod"
import superjson from "superjson"

import { initTRPC } from "@trpc/server"
import { serverEnv } from "@figtree/shared/env/server"
import { Context } from "./context"

export const t = initTRPC.context<Context>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    const zodError =
      error.cause instanceof z.ZodError ? z.flattenError(error.cause) : null

    const hideMessage =
      serverEnv.NODE_ENV === "production" &&
      shape.data.code === "INTERNAL_SERVER_ERROR"

    return {
      ...shape,
      message: zodError
        ? "Invalid input"
        : hideMessage
          ? "Internal server error"
          : shape.message,
      data: { ...shape.data, zodError },
    }
  },
})

export const router = t.router
export const mergeRouters = t.mergeRouters
export const middleware = t.middleware
export const procedure = t.procedure
export const createCallerFactory = t.createCallerFactory
