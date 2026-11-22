"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { NuqsAdapter } from "nuqs/adapters/next/app"
import { ToastProvider } from "@figtree/ui/components/toast"
import { TRPCReactProvider } from "@/trpc/provider"
import { LinkProvider } from "@figtree/ui/components/link"
import NextLink from "next/link"

function Providers({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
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
          <LinkProvider component={NextLink}>
            <TRPCReactProvider>{children}</TRPCReactProvider>
          </LinkProvider>
        </ToastProvider>
      </NuqsAdapter>
    </NextThemesProvider>
  )
}

export { Providers }
