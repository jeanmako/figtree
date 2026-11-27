"use client"

import Link from "next/link"
import { useParams, usePathname } from "next/navigation"

import { getAppSidebar } from "./nav-areas"
import { WorkspaceMenu } from "./workspace-menu"

import {
  Navigation,
  NavigationSection,
} from "@figtree/ui/components/shared/navigation"

export function AppSidebar(): React.ReactElement {
  const { workspace: slug } = useParams<{ workspace: string }>()
  const pathname = usePathname()

  const area = getAppSidebar({ slug })

  return (
    <Navigation
      location={pathname}
      linkComponent={Link}
      collapsible="none"
      contextControl={
        <div className="relative mt-2 inline-flex h-11 max-w-full items-center">
          <div className="flex w-full items-center justify-between">
            <WorkspaceMenu />
          </div>
        </div>
      }
      footer={<NavigationSection {...area.footer} />}
    >
      {area.sections.map((section, index) => (
        <NavigationSection key={section.title ?? index} {...section} />
      ))}
    </Navigation>
  )
}
