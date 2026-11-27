"use client"

import Link from "next/link"
import { useParams, usePathname } from "next/navigation"

import { getSettingsSidebar } from "./nav-areas"

import { Icons } from "@figtree/ui/components/icons"
import { buttonVariants } from "@figtree/ui/components/button"
import {
  Navigation,
  NavigationSection,
} from "@figtree/ui/components/shared/navigation"
import { cn } from "@figtree/ui/lib/utils"
import { Text } from "@figtree/ui/components/text"

export function SettingsSidebar(): React.ReactElement {
  const { workspace: slug } = useParams<{ workspace: string }>()
  const pathname = usePathname()

  const area = getSettingsSidebar({ slug })

  return (
    <Navigation
      location={pathname}
      linkComponent={Link}
      collapsible="none"
      contextControl={
        <div className="relative mt-2 inline-flex h-11 max-w-full items-center gap-x-1">
          <Link
            href={area.backHref!}
            className={cn(
              buttonVariants({ size: "icon", variant: "ghost" }),
              "[:hover,[data-pressed]]:bg-sidebar-accent-hover"
            )}
          >
            <Icons.arrowLeft className="size-4" />
          </Link>
          <Text variant="headingMd" tone="special" truncate>
            {area.title}
          </Text>
        </div>
      }
    >
      {area.sections.map((section, index) => (
        <NavigationSection key={section.title ?? index} {...section} />
      ))}
    </Navigation>
  )
}
