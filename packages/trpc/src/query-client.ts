import {
  defaultShouldDehydrateQuery,
  environmentManager,
  MutationCache,
  QueryCache,
  QueryClient,
} from "@tanstack/react-query"
import superjson from "superjson"
import { getApiCode, getTRPCCode } from "./client-errors"

const RETRYABLE_CODES = new Set(["INTERNAL_SERVER_ERROR", "TIMEOUT"])

const isServer = environmentManager.isServer()

function shouldRetry(failureCount: number, error: unknown) {
  if (failureCount >= 2) return false
  const code = getTRPCCode(error)
  // No code = the request never got a tRPC response (network failure).
  // Otherwise retry only transient server errors; 401/403/404/400 can't succeed on retry.
  return code === undefined || RETRYABLE_CODES.has(code)
}

let redirecting = false

function redirectToLogin(reason: string | null) {
  const { pathname, search } = window.location
  if (redirecting || pathname.startsWith("/login")) return // loop guard
  redirecting = true
  const params = new URLSearchParams({ next: pathname + search })
  if (reason === "session_expired") params.set("reason", reason)
  // Hard navigation on purpose: it drops the in-memory cache of the signed-out user
  window.location.href = `/login?${params}`
}

export function makeQueryClient() {
  const onError = (error: unknown) => {
    if (!isServer && getTRPCCode(error) === "UNAUTHORIZED") {
      redirectToLogin(getApiCode(error))
    }
  }

  return new QueryClient({
    queryCache: new QueryCache({ onError }),
    mutationCache: new MutationCache({ onError }),
    defaultOptions: {
      queries: {
        // Fresh for 2 min. Override per query for static data (settings, team config).
        staleTime: 2 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        retry: isServer ? false : shouldRetry,
      },
      dehydrate: {
        serializeData: superjson.serialize,
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === "pending",
      },
      hydrate: { deserializeData: superjson.deserialize },
    },
  })
}

let browserQueryClient: QueryClient | undefined

export function getQueryClient() {
  if (isServer) return makeQueryClient()
  return (browserQueryClient ??= makeQueryClient())
}
