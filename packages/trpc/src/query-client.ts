import {
  defaultShouldDehydrateQuery,
  environmentManager,
  MutationCache,
  QueryCache,
  QueryClient,
} from "@tanstack/react-query"
import { isTRPCClientError } from "@trpc/client"
import superjson from "superjson"

const RETRYABLE_CODES = new Set(["INTERNAL_SERVER_ERROR", "TIMEOUT"])

const isServer = environmentManager.isServer()

const getCode = (error: unknown) =>
  isTRPCClientError(error) ? error.data?.code : undefined

function shouldRetry(failureCount: number, error: unknown) {
  if (failureCount >= 2) return false
  const code = getCode(error)
  // No code = the request never got a tRPC response (network failure).
  // Otherwise retry only transient server errors; 401/403/404/400 can't succeed on retry.
  return code === undefined || RETRYABLE_CODES.has(code)
}

function redirectToLogin() {
  const { pathname, search } = window.location
  if (pathname.startsWith("/login")) return // loop guard
  // Hard navigation on purpose: it drops the in-memory cache of the signed-out user
  window.location.href = `/login?returnTo=${encodeURIComponent(pathname + search)}`
}

export function makeQueryClient() {
  const onError = (error: unknown) => {
    if (!isServer && getCode(error) === "UNAUTHORIZED") redirectToLogin()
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
