import { NextRequest, NextResponse } from "next/server"

import type { AuthUser } from "@figtree/auth/types"

import { getMiddlewareSession } from "./utils/get-session"
import { parse } from "./utils/parse-request"
import { isAuthRoute, isSensitiveRoute } from "./utils/route-config"
import { WorkspacesMiddleware } from "./workspaces"
import { appRedirect } from "./utils/app-redirect"

export async function AppMiddleware(req: NextRequest) {
  const { path, fullPath, searchParamsString } = parse(req)

  const forceDb = isSensitiveRoute(path)

  const lookup = await getMiddlewareSession(req, { forceDb })

  // API unreachable: a 503 is honest. Redirecting to /login would be wrong, since
  // login depends on the same API and the user did nothing wrong.
  if (!lookup.ok) {
    return new NextResponse("Service temporarily unavailable", {
      status: 503,
      headers: { "Retry-After": "5" },
    })
  }

  const session = lookup.session
  const defaultWorkspace = session?.user.defaultWorkspaceSlug

  if (!session && !isAuthRoute(path)) {
    const loginUrl = new URL("/login", req.url)

    if (path !== "/") {
      loginUrl.searchParams.set("next", fullPath)
    }

    return NextResponse.redirect(loginUrl)
  } else if (session) {
    /* Onboarding redirects
        - The path does not start with /onboarding or /account
        - User doesn't have a default workspace
    */

    if (
      !["/onboarding", "/account"].some((p) => path.startsWith(p)) &&
      !defaultWorkspace
      /*
       * TODO: Add a check for pending invites here.
       */
    ) {
      return NextResponse.redirect(new URL("/onboarding", req.url))
    } else if (
      ["/login", "/sign-up", "/workspaces", "/settings"].includes(path) ||
      path.startsWith("/settings/")
    ) {
      return WorkspacesMiddleware(req, session.user as AuthUser)
    }

    const appRedirectPath = await appRedirect(path)

    if (appRedirectPath) {
      return NextResponse.redirect(
        new URL(`${appRedirectPath}${searchParamsString}`, req.url)
      )
    }
  }

  return NextResponse.next()
}
