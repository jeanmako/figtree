export const RESERVED_SLUGS = new Set([
  "login",
  "signup",
  "portal",
  "forgot-password",
  "reset-password",
  "onboarding",
  "account",
  "settings",
  "workspaces",
  "businesses",
  "dashboard",
  "api",
  "auth",
])

export const validSlugRegex = new RegExp(/^[a-zA-Z0-9\-]+$/)

export function isValidSlug(slug: string): boolean {
  const normalized = slug.toLowerCase()

  return validSlugRegex.test(normalized) && !RESERVED_SLUGS.has(normalized)
}
