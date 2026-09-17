import { auth } from "./auth"

export type AuthSession = typeof auth.$Infer.Session.session
export type AuthUser = typeof auth.$Infer.Session.user

export type MiddlewareSession = {
  session: AuthSession
  user: AuthUser
} | null

export type AuthMethods = (typeof authMethods)[number]

export const authMethods = [
  "google",
  "github",
  "email",
  "saml",
  "credentials",
] as const
