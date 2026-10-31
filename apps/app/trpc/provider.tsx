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
import { serverEnv } from "@figtree/shared/env/server"
import { clientEnv } from "@figtree/shared/env/client"
import { getQueryClient } from "@figtree/trpc/query-client"
import { TRPCProvider } from "@figtree/trpc/react"
import type { AppRouter } from "@figtree/trpc/server"

function makeLinks() {
  const logger = loggerLink({
    enabled: (opts) =>
      serverEnv.NODE_ENV === "development" ||
      (opts.direction === "down" && opts.result instanceof Error),
  })

  const isServer = environmentManager.isServer()

  if (isServer) {
    // SSR pass of client components: absolute internal URL, no cookies available
    const url = `${serverEnv.SERVER_API_URL ?? clientEnv.NEXT_PUBLIC_SERVER_URL!}/trpc`
    return [logger, httpLink({ url, transformer: superjson })]
  }
  // Browser: same-origin through the Next rewrite, streamed batches
  return [
    logger,
    httpBatchStreamLink({ url: "/api/trpc", transformer: superjson }),
  ]
}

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
