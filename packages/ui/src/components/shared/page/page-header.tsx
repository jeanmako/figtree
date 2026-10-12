"use client"

import * as React from "react"
import { Button } from "@figtree/ui/components/button"
import { PageBreadcrumb, type PageBreadcrumbProps } from "./breadcrumb"
import { DynamicMenu, type DynamicMenuProps } from "../dynamic-menu"
import { cn } from "@figtree/ui/lib/utils"
import { Text } from "../../text"

export interface PageAction {
  render?: React.ReactElement
  variant?: "default" | "ghost" | "outline"
  label?: string
  tooltip?: React.ReactNode
  onClick?: () => void
  icon?: React.ReactNode
  disabled?: boolean
}

export interface PageHeaderProps {
  breadcrumb: PageBreadcrumbProps
  menu?: DynamicMenuProps
  addOn?: React.ReactNode
  actions?: PageAction[]
}

function ActionButton({ action }: { action: PageAction }) {
  return (
    <Button
      variant={action.variant ?? "ghost"}
      size={action.label ? "default" : "icon"}
      render={action.render}
      disabled={action.disabled}
      onClick={action.onClick}
      tooltip={action.tooltip && action.tooltip}
      className={cn("gap-1 px-2 [&_svg:not([class*='size-'])]:size-4")}
    >
      {action.icon && action.icon}
      {action.label && (
        <Text
          as="span"
          variant="bodySm"
          fontWeight="medium"
          tone={action.variant === "default" ? "inverse" : "quiet"}
          className="leading-normal"
        >
          {action.label}
        </Text>
      )}
    </Button>
  )
}

export function PageHeader({
  breadcrumb,
  addOn,
  menu,
  actions = [],
}: PageHeaderProps) {
  return (
    <header className="flex h-11 max-w-screen min-w-0 flex-row items-center border-b bg-transparent px-2">
      <div className="flex h-full w-full flex-row items-center justify-between gap-1.5">
        <div className="flex flex-1 flex-row gap-1">
          <PageBreadcrumb {...breadcrumb} />
          {addOn && addOn}
          {menu && <DynamicMenu {...menu} />}
        </div>

        {actions.length > 0 && (
          <div className="flex flex-row items-center gap-x-1">
            {actions.map((action, i) => (
              <ActionButton key={i} action={action} />
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
