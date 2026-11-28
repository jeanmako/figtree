"use client"

import { useSuspenseQuery } from "@tanstack/react-query"
import { useTRPC } from "@figtree/trpc/react"

export function useWorkspaceGeneralDetailsQuery() {
  const trpc = useTRPC()
  return useSuspenseQuery(trpc.workspace.generalSettings.queryOptions())
}
