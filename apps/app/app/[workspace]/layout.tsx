import { isTRPCClientError } from "@trpc/client"
import { notFound, redirect } from "next/navigation"
import { WorkspaceTRPCProvider } from "@/trpc/provider"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { SidebarProvider } from "@figtree/ui/components/sidebar"
import {
  getQueryClient,
  HydrateClient,
  workspaceTrpc,
  serverClient,
} from "@/trpc/server"

export default async function WorkspaceLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ workspace: string }>
}) {
  const { workspace: slug } = await params
  const trpc = workspaceTrpc(slug)

  try {
    await getQueryClient().query(trpc.workspace.current.queryOptions())
  } catch (error) {
    const code = isTRPCClientError(error) ? error.data?.code : undefined

    if (code === "NOT_FOUND") {
      // A renamed workspace? Only its members get an answer, so nothing leaks.
      const renamed = await serverClient.workspace.resolveSlug.query({ slug })
      if (renamed) redirect(`/${renamed.slug}`)
      notFound()
    }

    if (code === "UNAUTHORIZED") {
      redirect(`/login?next=${encodeURIComponent(`/${slug}`)}`)
    }

    throw error
  }

  return (
    // key: a different slug remounts the provider, giving a fresh cache and header
    <WorkspaceTRPCProvider key={slug} slug={slug}>
      <HydrateClient>
        <div className="flex h-screen w-full flex-col overflow-hidden bg-background">
          <SidebarProvider className="contents">
            <DashboardLayout>{children}</DashboardLayout>
          </SidebarProvider>
        </div>
      </HydrateClient>
    </WorkspaceTRPCProvider>
  )
}
