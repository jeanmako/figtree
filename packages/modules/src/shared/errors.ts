import { FigtreeApiError } from "@figtree/lib/errors"
import { APIError } from "better-auth"

function mapAuthError(error: unknown, fallback: string): FigtreeApiError {
  if (error instanceof APIError) {
    switch (error.statusCode) {
      case 400:
        return new FigtreeApiError({
          code: "bad_request",
          message: "Invalid request",
          cause: error,
        })
      case 401:
        return new FigtreeApiError({
          code: "unauthorized",
          message: "Sign in required",
          cause: error,
        })
      case 403:
        return new FigtreeApiError({
          code: "forbidden",
          message: "You don't have permission to do this",
          cause: error,
        })
      case 404:
        return new FigtreeApiError({
          code: "not_found",
          message: "Workspace not found",
          cause: error,
        })
      case 409:
        return new FigtreeApiError({
          code: "conflict",
          message: "That workspace URL is taken, try again",
          cause: error,
        })
      case 429:
        return new FigtreeApiError({
          code: "rate_limit_exceeded",
          message: "Too many requests, try again shortly",
          cause: error,
        })
    }
  }
  return new FigtreeApiError({
    code: "internal_server_error",
    message: fallback,
    cause: error,
  })
}

function isSlugTakenError(error: unknown): boolean {
  if (!(error instanceof APIError) || error.statusCode !== 400) return false
  const code = (error.body as { code?: string } | undefined)?.code
  // If this version sends a code, it must be the slug one; if it sends none, trust the 400
  return code === undefined || /SLUG/i.test(code)
}

export { mapAuthError, isSlugTakenError }
