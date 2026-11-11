import { isTRPCClientError } from "@trpc/client"
import type { AppRouter } from "./server"

const asTRPCError = (error: unknown) =>
  isTRPCClientError<AppRouter>(error) ? error : null

/** tRPC's own code ("UNAUTHORIZED", "NOT_FOUND"...). undefined = no tRPC response (network failure). */
export const getTRPCCode = (error: unknown) => asTRPCError(error)?.data?.code

/** Our code for expected failures ("exceeded_limit", "session_expired"...). null = unexpected. */
export const getApiCode = (error: unknown) =>
  asTRPCError(error)?.data?.apiCode ?? null

/** Zod field errors from a failed mutation, shaped for TanStack Form's server-side errors. */
export const getFieldErrors = (error: unknown) =>
  asTRPCError(error)?.data?.zodError?.fieldErrors ?? null
