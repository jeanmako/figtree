import { COOKIE_PREFIX } from "@figtree/auth/constants"
import type { MiddlewareSession } from "@figtree/auth/types"
import { getSessionCookie } from "better-auth/cookies"
import type { NextRequest } from "next/server"
import { API_URL } from "@/lib/api"

// The proxy runs on every navigation, so a slow API must not hang the whole site
const TIMEOUT_MS = 3_000

export type SessionLookup =
  { ok: true; session: MiddlewareSession | null } | { ok: false } // the API couldn't be reached. This is NOT the same as "signed out"

export async function getMiddlewareSession(
  req: NextRequest,
  { forceDb = false }: { forceDb?: boolean } = {}
): Promise<SessionLookup> {
  // Cheap exit: no session cookie means signed out, so skip the network hop.
  // Only checks the cookie's presence, which needs no secret.
  if (!getSessionCookie(req, { cookiePrefix: COOKIE_PREFIX })) {
    return { ok: true, session: null }
  }

  try {
    const url = new URL("/api/auth/get-session", API_URL)
    // Sensitive routes bypass the 5-minute cookie cache and hit the DB
    if (forceDb) url.searchParams.set("disableCookieCache", "true")

    const res = await fetch(url, {
      headers: { cookie: req.headers.get("cookie") ?? "" },
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })

    // 5xx = the API is unhealthy. Anything else non-OK is treated as "no session".
    if (res.status >= 500) return { ok: false }
    if (!res.ok) return { ok: true, session: null }

    // Better Auth answers 200 with `null` when the cookie is stale or revoked
    const body = (await res.json()) as MiddlewareSession | null
    return { ok: true, session: body?.user ? body : null }
  } catch (error) {
    console.error("[middleware] session lookup failed", error)
    return { ok: false }
  }
}
