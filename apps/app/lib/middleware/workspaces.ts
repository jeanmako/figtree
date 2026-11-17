import { NextRequest, NextResponse } from "next/server"

import type { AuthUser } from "@figtree/auth/types"

import { parse } from "./utils/parse-request"
import { isValidInternalRedirect } from "./utils/is-valid-internal-redirect"
import { getWorkspaceFromPath } from "./utils/workspace"

export async function WorkspacesMiddleware(req: NextRequest, user: AuthUser) {
  const { path, searchParamsObj, searchParamsString } = parse(req)

  // Handle ?next= with proper validation.
  if (
    searchParamsObj.next &&
    isValidInternalRedirect(searchParamsObj.next, req.url)
  ) {
    return NextResponse.redirect(new URL(searchParamsObj.next, req.url))
  }

  /*
   * If the path already contains a workspace slug,
   * leave it alone.
   *
   * Examples:
   * /acme
   * /acme/projects
   * /acme/settings/billing
   */
  const workspace = getWorkspaceFromPath(path)

  if (workspace) {
    return NextResponse.next()
  }

  const defaultWorkspace = user.defaultWorkspaceSlug

  console.log(defaultWorkspace, "defaultWorkspace")

  // If user has a default workspace, redirect them to it.
  if (defaultWorkspace) {
    let redirectPath = path

    // These routes represent "enter the app".
    if (
      ["/", "/dashboard", "/login", "/sign-up", "/workspaces"].includes(path)
    ) {
      redirectPath = ""
    }

    return NextResponse.redirect(
      new URL(
        `/${defaultWorkspace}${redirectPath}${searchParamsString}`,
        req.url
      )
    )
  }

  /*
   * TODO: Redirect user to the accept invite page if they
   * have a pending invite.
   */

  // No default workspace.
  return NextResponse.redirect(new URL("/onboarding", req.url))
}
