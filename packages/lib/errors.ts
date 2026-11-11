import { z } from "zod"

export const ErrorCodes = {
  bad_request: 400,
  unauthorized: 401,
  session_expired: 401,
  forbidden: 403,
  exceeded_limit: 403,
  not_found: 404,
  conflict: 409,
  invite_pending: 409,
  invite_expired: 410,
  unprocessable_entity: 422,
  rate_limit_exceeded: 429,
  internal_server_error: 500,
} as const

export type ErrorCodeKey = keyof typeof ErrorCodes

export type ErrorStatusCode = (typeof ErrorCodes)[ErrorCodeKey]

export const ErrorCode = z.enum(
  Object.keys(ErrorCodes) as [ErrorCodeKey, ...ErrorCodeKey[]]
)

export class FigtreeApiError extends Error {
  public readonly code: ErrorCodeKey
  public readonly statusCode: ErrorStatusCode

  constructor({
    code,
    message,
    cause,
  }: {
    code: ErrorCodeKey
    message: string
    cause?: unknown
  }) {
    super(message, { cause })

    this.name = "FigtreeApiError"
    this.code = code
    this.statusCode = ErrorCodes[code]

    Object.setPrototypeOf(this, new.target.prototype)
  }
}
