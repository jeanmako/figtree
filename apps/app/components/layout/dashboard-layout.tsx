"use client"

import { useSidebar } from "@figtree/ui/components/sidebar"
import { Button } from "@figtree/ui/components/button"
import { Icons } from "@figtree/ui/components/icons"
import { PropsWithChildren } from "react"
import { cn } from "@figtree/ui/lib/utils"
import { useParams, usePathname } from "next/navigation"
import { SettingsSidebar } from "./sidebar/settings-sidebar"
import { AppSidebar } from "./sidebar/app-sidebar"

export const DashboardLayout = ({ children }: PropsWithChildren) => {
  const { state } = useSidebar()
  const { workspace: slug } = useParams<{ workspace: string }>()
  const pathname = usePathname()

  const isSettings = pathname.startsWith(`/${slug}/settings`)

  const sidebar = isSettings ? <SettingsSidebar /> : <AppSidebar />
  return (
    <div className="relative flex min-h-0 flex-1">
      {sidebar}
      <div className="relative flex min-w-0 flex-[1_1_0%] flex-col">
        <div className="relative flex min-h-0 min-w-0 flex-[1_1_0%] flex-col bg-sidebar">
          <main
            className={cn(
              "relative my-1.5 me-1.5 flex flex-auto flex-col place-items-stretch overflow-hidden rounded-[12px] bg-background shadow-100",
              state === "collapsed" && "ms-1.5"
            )}
          >
            <div className="flex h-full w-full">{children}</div>
          </main>
        </div>
        <div className="h-7 w-full shrink bg-sidebar">
          <div className="relative -mt-1 size-full h-7">
            <div className="absolute inset-x-0 bottom-0 h-8 w-full ps-0.5 pe-3 pt-0.5">
              <div className="relative size-full">
                <div className="flex h-full flex-row items-center justify-end px-0.5 pt-0.5">
                  <div className="flex h-full min-w-0 flex-row items-center">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="py-0 ps-2.5 pe-3 text-quiet hover:text-sidebar-accent-foreground [:hover,[data-pressed]]:bg-sidebar-accent"
                    >
                      <Icons.leaf className="size-4" />
                      Ask Fig
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
