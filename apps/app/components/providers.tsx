"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { NuqsAdapter } from "nuqs/adapters/next/app"
import { ToastProvider } from "@figtree/ui/components/toast"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { FetchError } from "@figtree/lib/fetcher"

declare module "@tanstack/react-query" {
  interface Register {
    defaultError: FetchError
  }
}

function Providers({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  const [queryClient] = React.useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30 * 60 * 1000,
            retry: (failureCount, error) => {
              const fetchError = error as FetchError
              // Never retry 4xx errors ::: they won't resolve themselves
              if (fetchError.status >= 400 && fetchError.status < 500)
                return false
              // Retry server errors up to 2 times
              return failureCount < 2
            },
          },
        },
      })
  )

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      <NuqsAdapter>
        <ToastProvider>
          <QueryClientProvider client={queryClient}>
            {children}
          </QueryClientProvider>
        </ToastProvider>
      </NuqsAdapter>
    </NextThemesProvider>
  )
}

export { Providers }
