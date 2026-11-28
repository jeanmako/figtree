import { Suspense } from "react"

import { HydrateClient, prefetch, workspaceTrpc } from "@/trpc/server"
import { GeneralSettingsPageClient } from "@/modules/workspace/settings/main/page-client"
import { Spinner } from "@figtree/ui/components/spinner"

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ workspace: string }>
}) {
  const { workspace: slug } = await params
  const trpc = workspaceTrpc(slug)
  prefetch(trpc.workspace.generalSettings.queryOptions())

  return (
    <HydrateClient>
      <Suspense fallback={<Spinner />}>
        <GeneralSettingsPageClient />
      </Suspense>
    </HydrateClient>
  )
}
