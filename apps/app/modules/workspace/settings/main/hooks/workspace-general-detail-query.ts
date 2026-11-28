"use client"

import { useQuery } from "@tanstack/react-query"
import { useTRPC } from "@figtree/trpc/react"

export function useWorkspaceGeneralDetailsQuery() {
  const trpc = useTRPC()

  return useQuery(trpc.workspace.generalSettings.queryOptions())
}
