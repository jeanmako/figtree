import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { SidebarProvider } from "@figtree/ui/components/sidebar"

type Props = { children: React.ReactNode }

const layout = async ({ children }: Props) => {
  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-background">
      <SidebarProvider className="contents">
        <DashboardLayout>{children}</DashboardLayout>
      </SidebarProvider>
    </div>
  )
}

export default layout
