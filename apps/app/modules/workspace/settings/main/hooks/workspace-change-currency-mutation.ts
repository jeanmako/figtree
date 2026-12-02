"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useTRPC } from "@figtree/trpc/react"
import { toastManager } from "@figtree/ui/components/toast"
import { currencyLabel } from "@/modules/workspace/constants"

const CURRENCY_TOAST = "settings-currency"

export function useChangeCurrencyMutation() {
  const trpc = useTRPC()
  const queryClient = useQueryClient()

  return useMutation(
    trpc.workspace.changeCurrency.mutationOptions({
      onSuccess: async (saved) => {
        const key = trpc.workspace.generalSettings.queryKey()
        await queryClient.cancelQueries({ queryKey: key })
        queryClient.setQueryData(key, saved)

        void queryClient.invalidateQueries(trpc.workspace.current.queryFilter())
        // TODO: when packages/services exist: invalidate their queries too

        toastManager.add({
          id: CURRENCY_TOAST,
          type: "success",
          title: `Currency changed to ${currencyLabel(saved.regional.currencyCode)}`,
        })
      },
      onError: (error) => {
        toastManager.add({
          id: CURRENCY_TOAST,
          type: "error",
          priority: "high",
          title:
            error.data?.code === "FORBIDDEN"
              ? "Only the account owner can change the currency."
              : "Couldn't change the currency. Try again.",
        })
      },
    })
  )
}
