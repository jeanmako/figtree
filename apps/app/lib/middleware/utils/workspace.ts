import { NextRequest, NextResponse } from "next/server"
import { isValidSlug } from "@figtree/lib/reserved-slugs"

import type { AuthUser } from "@figtree/auth/types"

export function getWorkspaceFromPath(pathname: string) {
  const segments = pathname.split("/").filter(Boolean)

  if (segments.length === 0) {
    return null
  }

  const slug = segments[0]

  if (!isValidSlug(slug as string)) {
    return null
  }

  return {
    slug,
  }
}

export async function redirectToDefaultWorkspace(
  req: NextRequest,
  session: AuthUser
) {
  const workspace = session.defaultWorkspaceSlug

  if (!workspace) {
    return NextResponse.redirect(new URL("/onboarding", req.url))
  }

  return NextResponse.redirect(new URL(`/${workspace}/dashboard`, req.url))
}
