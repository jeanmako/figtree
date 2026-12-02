"use client"

import { usePathname, useRouter } from "next/navigation"
import { useMutation } from "@tanstack/react-query"
import { useTRPC } from "@figtree/trpc/react"
import { toastManager } from "@figtree/ui/components/toast"

const SLUG_TOAST = "settings-slug"

// /{old}/settings/general?edit=slug  ->  /{new}/settings/general (param dropped)
function withSlug(pathname: string, from: string, to: string) {
  const [, first, ...rest] = pathname.split("/")
  return first === from ? `/${[to, ...rest].join("/")}` : `/${to}`
}

export function useChangeSlugMutation(currentSlug: string) {
  const trpc = useTRPC()
  const router = useRouter()
  const pathname = usePathname()

  return useMutation(
    trpc.workspace.changeSlug.mutationOptions({
      onSuccess: (saved) => {
        toastManager.add({
          id: SLUG_TOAST,
          type: "success",
          title: "Workspace URL changed",
        })
        /** No invalidateQueries here: the workspace slug is used in the query key for all workspace queries,
         * so they will be automatically invalidated when the URL changes.
         * The old slug no longer resolves, so a refetch with the old x-workspace-slug header would fail
         */
        router.replace(withSlug(pathname, currentSlug, saved.slug))
      },
      onError: (error) => {
        if (error.data?.code === "CONFLICT") return
        toastManager.add({
          id: SLUG_TOAST,
          type: "error",
          priority: "high",
          title:
            error.data?.code === "FORBIDDEN"
              ? "Only workspace owners and admins can change the URL."
              : "Couldn't change the URL. Try again.",
        })
      },
    })
  )
}
