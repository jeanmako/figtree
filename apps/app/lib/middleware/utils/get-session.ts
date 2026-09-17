import { auth } from "@figtree/auth/auth"
import { MiddlewareSession } from "@figtree/auth/types"
import { getCookieCache } from "better-auth/cookies"
import { type NextRequest } from "next/server"
import { serverEnv } from "@figtree/shared/env/server"

const IS_PROD = serverEnv.NODE_ENV === "production"

const AUTH_COOKIE_PREFIX = IS_PROD ? "__Secure-figtree" : "figtree"

export async function getMiddlewareSession(
  req: NextRequest,
  { forceDb = false }: { forceDb?: boolean } = {}
) {
  try {
    if (!forceDb) {
      const cached = await getCookieCache(req, {
        cookiePrefix: AUTH_COOKIE_PREFIX,
        secret: serverEnv.BETTER_AUTH_SECRET,
      })

      if (cached) {
        return cached
      }
    }

    const result = await auth.api.getSession({
      headers: req.headers,
      query: { disableCookieCache: true },
    })

    return result as MiddlewareSession
  } catch {
    return null
  }
}
