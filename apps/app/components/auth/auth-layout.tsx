"use client"

import { type ReactNode } from "react"
import { cn } from "@figtree/ui/lib/utils"
import AuthGraininetBg from "@/components/auth/auth-grainient-bg"
import { Icons } from "@figtree/ui/components/icons"
import { usePathname } from "next/navigation"
import { Text } from "@figtree/ui/components/text"

type Props = {
  children: ReactNode
}

export const AuthLayoutWrapper = ({ children }: Props) => {
  const pathname = usePathname()

  console.log(pathname)
  return (
    <div className="relative flex">
      <div className="flex min-h-screen w-full flex-col">
        <header
          className={cn(
            "flex shrink-0 flex-col items-center pt-24",
            pathname === "/login"
              ? "pt-30"
              : pathname.startsWith("/onboarding") && "pt-12"
          )}
        >
          <div className="inset-s-9 absolute top-6">
            <Icons.logoWithText className="h-6 w-auto text-foreground-inverse" />
          </div>
        </header>
        <main className="mt-7 flex flex-1 shrink-0 flex-col items-center">
          {children}
        </main>
        {pathname === "/signup" && (
          <footer className="mt-auto flex flex-col items-center justify-center px-6 py-4">
            <Text as="div" variant="bodySm" tone="quiet-on-dark">
              By continuing, you agree to the Terms and Privacy Policy, and to
              receive marketing emails from Figtree. Unsubscribe anytime.
            </Text>
          </footer>
        )}
        <AuthGraininetBg />
      </div>
    </div>
  )
}
