import z from "zod"
import superjson from "superjson"
import { initTRPC, TRPCError } from "@trpc/server"
import { getSessionCookie } from "better-auth/cookies"
import { COOKIE_PREFIX } from "@figtree/auth/constants"
import { FigtreeApiError, type ErrorCodeKey } from "@figtree/lib/errors"
import type { Actor, WorkspaceActor } from "@figtree/modules/shared/types"
import { serverEnv } from "@figtree/shared/env/server"
import type { Context } from "./context"

/** Compile-time exhaustive: adding an ErrorCodes entry fails here until it's mapped.
 * Thanks Claude for this 😁
 */
const trpcCode = {
  bad_request: "BAD_REQUEST",
  unauthorized: "UNAUTHORIZED",
  session_expired: "UNAUTHORIZED",
  forbidden: "FORBIDDEN",
  exceeded_limit: "FORBIDDEN",
  not_found: "NOT_FOUND",
  conflict: "CONFLICT",
  invite_pending: "CONFLICT",
  invite_expired: "NOT_FOUND", // tRPC has no 410. Clients branch on apiCode, not HTTP status
  unprocessable_entity: "UNPROCESSABLE_CONTENT", // tRPC v11; on v10 use BAD_REQUEST
  rate_limit_exceeded: "TOO_MANY_REQUESTS",
  internal_server_error: "INTERNAL_SERVER_ERROR",
} as const satisfies Record<ErrorCodeKey, TRPCError["code"]>

export const t = initTRPC.context<Context>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    const apiError = error.cause instanceof FigtreeApiError ? error.cause : null
    const zodError =
      error.cause instanceof z.ZodError ? z.flattenError(error.cause) : null

    // FigtreeApiError messages are client-safe by contract. Anything ELSE that
    // ends up as a 500 is a bug or an infrastructure error: never show it in prod.
    const hideMessage =
      serverEnv.NODE_ENV === "production" &&
      shape.data.code === "INTERNAL_SERVER_ERROR" &&
      !apiError

    return {
      ...shape,
      message: zodError
        ? "Invalid input"
        : hideMessage
          ? "Internal server error"
          : shape.message,
      data: {
        ...shape.data,
        zodError,
        // Our code for every expected failure, so clients branch on one field.
        // (`data.code` is already tRPC's own, hence the distinct name.)
        apiCode: apiError?.code ?? (zodError ? ("bad_request" as const) : null),
        apiDetails: apiError?.details ?? null,
      },
    }
  },
})

// tRPC wraps whatever a resolver throws, so FigtreeApiError arrives as cause
const apiErrors = t.middleware(async ({ next }) => {
  const result = await next()
  if (!result.ok && result.error.cause instanceof FigtreeApiError) {
    const e = result.error.cause
    throw new TRPCError({
      code: trpcCode[e.code],
      message: e.message,
      cause: e,
    })
  }
  return result
})

export const router = t.router
export const mergeRouters = t.mergeRouters
export const middleware = t.middleware
export const createCallerFactory = t.createCallerFactory

/** No auth required, but errors are still mapped. */
export const procedure = t.procedure.use(apiErrors)

/** TIER 1: signed in. Workspace not required (e.g. creating the first one). */
export const protectedProcedure = procedure.use(({ ctx, next }) => {
  const { user, session } = ctx
  if (!user || !session) {
    // A session cookie that no longer resolves means expired; no cookie, never signed in.
    const hadCookie = Boolean(
      getSessionCookie(ctx.headers, { cookiePrefix: COOKIE_PREFIX })
    )
    throw new FigtreeApiError({
      code: hadCookie ? "session_expired" : "unauthorized",
      message: hadCookie ? "Your session has expired" : "Sign in required",
    })
  }

  const actor: Actor = {
    userId: user.id,
    email: user.email,
    headers: ctx.headers,
  }
  return next({ ctx: { user, session, actor } })
})

/**
 * TIER 2: tenancy. The ONLY place a WorkspaceActor is minted. Establishes who and
 * where; what the role may do is checked in services (requirePermission/requireRole).
 */

const tenantProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  // The workspace slug from the URL, not Better Auth's active organization.
  const workspaceSlug = ctx.headers.get("x-workspace-slug")

  if (!workspaceSlug) {
    throw new FigtreeApiError({
      code: "not_found",
      message: "Workspace not found",
    })
  }

  const membership = await ctx.modules.workspace.getMembership(
    ctx.user.id,
    workspaceSlug
  )
  if (!membership) {
    throw new FigtreeApiError({
      code: "not_found",
      message: "Workspace not found",
    })
  }

  const actor: WorkspaceActor = {
    ...ctx.actor,
    workspaceId: membership.workspaceId,
    workspaceStatus: membership.workspaceStatus,
    role: membership.role,
    memberId: membership.id,
  }
  return next({ ctx: { actor } })
})

// Default for every workspace route. An archived workspace is readable but not writable

export const workspaceProcedure = tenantProcedure.use(({ ctx, type, next }) => {
  if (type === "mutation" && ctx.actor.workspaceStatus === "archived") {
    throw new FigtreeApiError({
      code: "forbidden",
      message: "This workspace is archived",
    })
  }
  return next()
})

// Archive/unarchive ONLY: same tenancy, without the archived-write guard.
export const workspaceLifecycleProcedure = tenantProcedure
