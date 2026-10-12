"use client"

import { AppSidebar } from "@/components/layout/sidebar/app-sidebar"
import { DashboardHeader } from "@/components/layout/header"
import { PropsWithChildren } from "react"

export const DashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="relative flex min-h-0 flex-1">
      <DashboardHeader />
      <div className="fixed flex h-full w-full items-start overflow-clip">
        <AppSidebar />
        <main className="mt-11 flex min-h-full min-w-0 flex-auto items-stretch overflow-hidden! bg-surface ps-60">
          <div className="flex h-full w-full">{children}</div>
        </main>
      </div>
    </div>
  )
}
