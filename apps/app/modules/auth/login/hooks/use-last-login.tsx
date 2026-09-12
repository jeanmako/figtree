"use client"

import { useState, useEffect } from "react"
import { localStorage } from "@figtree/lib/local-storage"
import { cn } from "@figtree/ui/lib/utils"
import { AuthMethods } from "@figtree/auth/types"

export function useLastLogin() {
  const [lastUsed, setLastUsed] = useState<AuthMethods | undefined>(() => {
    const storedValue = localStorage.getItem("last_figtree_login_method")
    return storedValue ? (storedValue as AuthMethods) : undefined
  })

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
    <div className="absolute -top-1/2 -right-2 flex h-max translate-y-1/2 items-center justify-center rounded-sm border bg-background px-1.5">
      <span className={cn("text-[11px] text-quiet", className)}>Last used</span>
    </div>
  )
}
