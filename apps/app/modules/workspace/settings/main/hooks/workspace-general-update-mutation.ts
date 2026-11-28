"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useTRPC } from "@figtree/trpc/react"

export function useWorkspaceGeneralUpdateMutation() {
  const trpc = useTRPC()
  const queryClient = useQueryClient()

  return useMutation(
    trpc.workspace.updateGeneral.mutationOptions({
      onSuccess: async (saved) => {
        const key = trpc.workspace.generalSettings.queryKey()
        await queryClient.cancelQueries({ queryKey: key }) // drop any older in-flight fetch
        queryClient.setQueryData(key, saved) // write straight to the cache since saved returns the same as a generalSettings query
        void queryClient.invalidateQueries(trpc.workspace.current.queryFilter()) // NO need to await the current refetch here
      },
    })
  )
}
