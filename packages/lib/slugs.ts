export const MIN_SLUG_LENGTH = 3
export const MAX_SLUG_LENGTH = 64

export const RESERVED_SLUGS = new Set([
  "login",
  "signup",
  "onboarding",
  "account",
  "settings",
  "workspaces",
  "dashboard",
  "invite",
  "verify",
  "forgot-password",
  "reset-password",
  "api",
  "admin",
  "app",
  "www",
])

export const validSlugRegex = new RegExp(/^[a-zA-Z0-9\-]+$/)

export function isValidSlug(slug: string): boolean {
  const normalized = slug.toLowerCase()

  return validSlugRegex.test(normalized) && !RESERVED_SLUGS.has(normalized)
}
