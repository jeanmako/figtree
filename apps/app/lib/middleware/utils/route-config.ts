const PUBLIC_EXACT = new Set(["/", "/forgot-password"])

const PUBLIC_PREFIXES = ["/auth/reset-password", "/auth/verify-email"]

export function isPublicRoute(pathname: string): boolean {
  return (
    PUBLIC_EXACT.has(pathname) ||
    PUBLIC_PREFIXES.some((p) => pathname.startsWith(p))
  )
}

const AUTH_EXACT = new Set(["/login", "/signup", "/forgot-password"])
const AUTH_PREFIXES = ["/auth/reset-password/", "/auth/verify-email/"]

export function isAuthRoute(pathname: string): boolean {
  return (
    AUTH_EXACT.has(pathname) ||
    AUTH_PREFIXES.some((p) => pathname.startsWith(p))
  )
}

const SENSITIVE_WORKSPACE_ROUTES = [
  "/settings/billing",
  "/settings/security",
  "/account/password",
] as const

export function isSensitiveRoute(pathname: string): boolean {
  const [workspaceSlug, section, page] = pathname.split("/")

  if (!workspaceSlug || !section || !page) {
    return false
  }

  const route = `/${section}/${page}`

  return SENSITIVE_WORKSPACE_ROUTES.includes(
    route as (typeof SENSITIVE_WORKSPACE_ROUTES)[number]
  )
}

export const ONBOARDING_PREFIX = "/onboarding"

export function isOnboardingRoute(pathname: string): boolean {
  return pathname.startsWith(ONBOARDING_PREFIX)
}

// Dashboard root — paths that should redirect to the user's default workspace

const WORKSPACE_AGNOSTIC_ROUTES = new Set([
  "/",
  "/dashboard",
  "/login",
  "/signup",
  "/workspaces",
  "/settings",
])

export function isWorkspaceAgnosticRoute(pathname: string): boolean {
  return WORKSPACE_AGNOSTIC_ROUTES.has(pathname)
}
