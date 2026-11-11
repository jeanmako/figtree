// context.ts: the shape this init expects (I haven't seen yours)
import type { CreateFastifyContextOptions } from "@trpc/server/adapters/fastify"
import { fromNodeHeaders } from "better-auth/node"
import type { Auth } from "@figtree/auth/types"
import type { Modules } from "@figtree/modules"

export function createContextFactory(deps: { auth: Auth; modules: Modules }) {
  return async ({ req }: CreateFastifyContextOptions) => {
    const headers = fromNodeHeaders(req.headers)
    // Authorization decisions read the database, not the session cookie cache
    const result = await deps.auth.api.getSession({
      headers,
      query: { disableCookieCache: true },
    })
    return {
      ...deps,
      headers,
      ip: req.ip,
      user: result?.user ?? null,
      session: result?.session ?? null,
    }
  }
}

export type Context = Awaited<
  ReturnType<ReturnType<typeof createContextFactory>>
>
