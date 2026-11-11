import { createAuth } from "./auth"

export type Auth = ReturnType<typeof createAuth>
export type AuthSession = Auth["$Infer"]["Session"]["session"]
export type AuthUser = Auth["$Infer"]["Session"]["user"]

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
