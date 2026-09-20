"use client"

import { useState, useEffect } from "react"

import { localStorage } from "@figtree/lib/local-storage"
import { cn } from "@figtree/ui/lib/utils"
import { AuthMethods } from "@figtree/auth/types"
import { Text } from "@figtree/ui/components/text"

export function useLastLogin() {
  const [lastUsed, setLastUsed] = useState<AuthMethods | undefined>(undefined)

  useEffect(() => {
    const storedValue = localStorage.getItem("last_figtree_login_method")

    if (storedValue) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLastUsed(storedValue as AuthMethods)
    }
  }, [])

  useEffect(() => {
    if (lastUsed) {
      localStorage.setItem("last_figtree_login_method", lastUsed)
    } else {
      localStorage.removeItem("last_figtree_login_method")
    }
  }, [lastUsed])

  return [lastUsed, setLastUsed] as const
}

export const LastUsed = ({ className }: { className?: string }) => {
  return (
    <div className="absolute -top-2 -right-2 flex h-5 items-center justify-center rounded-lg border-2 border-background bg-cyan-100 px-1.5">
      <Text
        variant="bodyXs"
        fontWeight="medium"
        tone="link"
        className={cn(className)}
      >
        Last used
      </Text>
    </div>
  )
}
