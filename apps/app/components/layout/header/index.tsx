import { Icons } from "@figtree/ui/components/icons"
import React from "react"
import { WorkspaceMenu } from "../sidebar/workspace-menu"
import { ActivityControl } from "./activity-control"
import { Button } from "@figtree/ui/components/button"

export const DashboardHeader = () => {
  return (
    <div className="inset-s-0 fixed top-0 z-10 h-11 w-full bg-super shadow-xs">
      <div className="flex h-full w-full items-center justify-start">
        <div className="flex h-full flex-1 items-center">
          <div className="h-full w-60">
            <div className="flex h-full items-center px-5">
              <Icons.logoWithText className="h-5 w-auto text-foreground" />
            </div>
          </div>
        </div>
        <div className="flex h-full flex-1 items-center justify-center">
          <ActivityControl />
        </div>
        <div className="flex h-full flex-1 justify-end">
          <div className="flex flex-row items-center gap-x-2 pe-5">
            <Button size="icon-xl" variant="inverse">
              <Icons.leaf className="size-4!" />
              <span className="sr-only">Ask Fig</span>
            </Button>
            <WorkspaceMenu />
          </div>
        </div>
      </div>
    </div>
  )
}
