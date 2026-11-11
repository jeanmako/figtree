"use client"
import { environmentManager, QueryClientProvider } from "@tanstack/react-query"
import {
  createTRPCClient,
  httpBatchStreamLink,
  httpLink,
  loggerLink,
} from "@trpc/client"
import { useState } from "react"
import superjson from "superjson"
import { clientEnv } from "@figtree/shared/env/client"
import { getQueryClient, makeQueryClient } from "@figtree/trpc/query-client"
import { TRPCProvider } from "@figtree/trpc/react"
import type { AppRouter } from "@figtree/trpc/server"

function makeLinks(workspaceSlug?: string) {
  const logger = loggerLink({
    enabled: (opts) =>
      process.env.NODE_ENV === "development" ||
      (opts.direction === "down" && opts.result instanceof Error),
  })

  // The API's workspaceProcedure verifies membership for this slug on every call
  const headers = workspaceSlug
    ? { "x-workspace-slug": workspaceSlug }
    : undefined

  if (environmentManager.isServer()) {
    // SSR pass of client components: absolute internal URL, no cookies available.
    // Private data must be prefetched in a server component; anything else makes
    // an unauthenticated attempt here and is re-fetched in the browser after hydration.
    const url = `${process.env.SERVER_API_URL ?? clientEnv.NEXT_PUBLIC_SERVER_URL!}/trpc`
    return [logger, httpLink({ url, transformer: superjson, headers })]
  }

  // Browser: same-origin through the Next rewrite, streamed batches
  return [
    logger,
    httpBatchStreamLink({ url: "/api/trpc", transformer: superjson, headers }),
  ]
}

/** Root provider: no workspace header. Used by login, onboarding and account pages. */
export function TRPCReactProvider({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient()
  const [trpcClient] = useState(() =>
    createTRPCClient<AppRouter>({ links: makeLinks() })
  )

  return (
    <QueryClientProvider client={queryClient}>
      <TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>
        {children}
      </TRPCProvider>
    </QueryClientProvider>
  )
}

/**
 * Nested under app/[workspace]. Render it with `key={slug}` so React remounts it when
 * the workspace changes: that gives a fresh QueryClient (no cache from the previous
 * workspace) and a fresh client with the new slug. useState initializers run once per mount.
 */
export function WorkspaceTRPCProvider({
  slug,
  children,
}: {
  slug: string
  children: React.ReactNode
}) {
  const [queryClient] = useState(() => makeQueryClient())
  const [trpcClient] = useState(() =>
    createTRPCClient<AppRouter>({ links: makeLinks(slug) })
  )

  return (
    <QueryClientProvider client={queryClient}>
      <TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>
        {children}
      </TRPCProvider>
    </QueryClientProvider>
  )
}
