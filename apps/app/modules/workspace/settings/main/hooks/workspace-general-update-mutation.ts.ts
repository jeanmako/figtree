"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useTRPC } from "@figtree/trpc/react"

export function useWorkspaceGeneralUpdateMutation() {
  const trpc = useTRPC()
  const queryClient = useQueryClient()

  return useMutation(
    trpc.workspace.updateGeneral.mutationOptions({
      // TODO: Also invalidate any workspace-list query
      onSuccess: () => [
        queryClient.invalidateQueries(trpc.workspace.current.queryFilter()),
        queryClient.invalidateQueries(
          trpc.workspace.generalSettings.queryOptions()
        ),
      ],
    })
  )
}
