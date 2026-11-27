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
import { SaveBarProvider } from "@/modules/settings/hooks/save-bar-context"
import { SaveBar } from "@/modules/settings/components/save-bar"

export default async function SettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SaveBarProvider>
      <SaveBar />
      {children}
    </SaveBarProvider>
  )
}
