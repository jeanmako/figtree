"use client"

import Link from "next/link"
import { useParams, usePathname } from "next/navigation"

import {
  NAV_AREAS,
  type NavAreaKey,
} from "@/components/layout/sidebar/nav-areas"
import { buttonVariants } from "@figtree/ui/components/button"
import { Icons } from "@figtree/ui/components/icons"
import {
  Navigation,
  NavigationSection,
} from "@figtree/ui/components/shared/navigation"
import { cn } from "@figtree/ui/lib/utils"
import { WorkspaceMenu } from "./workspace-menu"

export function AppSidebar(): React.ReactElement {
  const { workspace: slug } = useParams<{ workspace: string }>()
  const pathname = usePathname()

  const isSettings = pathname.startsWith(`/${slug}/settings`)
  const currentArea: NavAreaKey = isSettings ? "settings" : "main"

  const area = NAV_AREAS[currentArea]({ slug })

  return (
    <Navigation
      location={pathname}
      linkComponent={Link}
      collapsible="none"
      contextControl={
        <div className="relative mt-2 inline-flex h-11 max-w-full items-center">
          {isSettings ? (
            <Link
              href={area.backHref as string}
              className={cn(
                buttonVariants({ size: "sm", variant: "ghost" }),
                "[:hover,[data-pressed]]:bg-sidebar-accent-hover"
              )}
            >
              <Icons.arrowLeft />
              <span className="truncate font-medium">{area.title}</span>
            </Link>
          ) : (
            <div className="flex w-full items-center justify-between">
              <WorkspaceMenu />
              {/* <SidebarBtnTrigger isOutside={false} /> */}
            </div>
          )}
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
