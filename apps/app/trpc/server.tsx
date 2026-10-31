/* eslint-disable @typescript-eslint/no-explicit-any */
import "server-only"
import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query"
import { createTRPCClient, httpLink, loggerLink } from "@trpc/client"
import {
  createTRPCOptionsProxy,
  type TRPCQueryOptions,
} from "@trpc/tanstack-react-query"
import { headers } from "next/headers"
import { cache } from "react"
import superjson from "superjson"
import { makeQueryClient } from "@figtree/trpc/query-client"
import type { AppRouter } from "@figtree/trpc/server"
import { serverEnv } from "@figtree/shared/env/server"
import { clientEnv } from "@figtree/shared/env/client"

export const getQueryClient = cache(makeQueryClient)

// Private network address when available (skips DNS/TLS/CDN), public URL otherwise
const API_URL = serverEnv.SERVER_API_URL ?? clientEnv.NEXT_PUBLIC_SERVER_URL!

// Streamed prefetches keep the RSC response open, so a hung API call must not hang the page
const SSR_FETCH_TIMEOUT_MS = 8_000

function fetchWithTimeout(input: RequestInfo | URL, init?: RequestInit) {
  const timeout = AbortSignal.timeout(SSR_FETCH_TIMEOUT_MS)
  const signal = init?.signal
    ? AbortSignal.any([init.signal, timeout])
    : timeout
  return fetch(input, { ...init, signal })
}

async function forwardedHeaders() {
  const cookie = (await headers()).get("cookie")
  return cookie ? { cookie } : {}
}

function makeServerClient() {
  return createTRPCClient<AppRouter>({
    links: [
      // Must come first: terminating links never call next()
      loggerLink({
        enabled: (opts) =>
          serverEnv.NODE_ENV === "development" ||
          (opts.direction === "down" && opts.result instanceof Error),
      }),
      // Unbatched on purpose: a batch link would make fast prefetches wait for the slowest
      httpLink({
        url: `${API_URL}/trpc`,
        transformer: superjson,
        fetch: fetchWithTimeout,
        headers: forwardedHeaders, // resolved per call, so one module-level client is safe
      }),
    ],
  })
}

// For route handlers and auth callbacks: serverClient.service.create.mutate(...)
export const serverClient = makeServerClient()

export const trpc = createTRPCOptionsProxy<AppRouter>({
  client: serverClient,
  queryClient: getQueryClient,
})

export function HydrateClient({ children }: { children: React.ReactNode }) {
  return (
    <HydrationBoundary state={dehydrate(getQueryClient())}>
      {children}
    </HydrationBoundary>
  )
}

export function prefetch<T extends ReturnType<TRPCQueryOptions<any>>>(
  queryOptions: T
) {
  const queryClient = getQueryClient()
  if (queryOptions.queryKey[1]?.type === "infinite") {
    void queryClient.infiniteQuery(queryOptions as any).catch(noop)
  } else {
    void queryClient.query(queryOptions).catch(noop)
  }
}

export function batchPrefetch<T extends ReturnType<TRPCQueryOptions<any>>>(
  list: T[]
) {
  for (const queryOptions of list) prefetch(queryOptions)
}
