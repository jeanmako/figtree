"use client"

import React from "react"
import { Button } from "@figtree/ui/components/button"
import { Icons } from "@figtree/ui/components/icons"
import { cn } from "@figtree/ui/lib/utils"
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuTrigger,
  MenuGroup,
  MenuSeparator,
} from "@figtree/ui/components/menu"
import { signOut } from "@figtree/auth/auth-client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Text } from "@figtree/ui/components/text"
import { useSidebar } from "@figtree/ui/components/sidebar"

type Props = {
  group: {
    items: {
      name: string
      href?: string
      action?: () => void
    }[]
  }[]
}

export const WorkspaceMenu = () => {
  const router = useRouter()
  const { state } = useSidebar()
  const slug = "figtree" // Replace with actual slug logic
  const name = "Figtree" // Replace with actual workspace name logic
  const links: Props = {
    group: [
      {
        items: [
          {
            name: "Settings",
            href: `/${slug}/settings`,
          },
          {
            name: "Invite and manage members",
            href: `/${slug}/settings/members`,
          },
        ],
      },
      {
        items: [
          {
            name: "Switch workspace",
            href: `/${slug}/settings`,
          },
          {
            name: "Log out",
            action: async () =>
              await signOut({
                fetchOptions: {
                  onSuccess: () => {
                    router.push("/login") // redirect to login page
                  },
                },
              }),
          },
        ],
      },
    ],
  }

  return (
    <Menu>
      <MenuTrigger
        render={
          <Button
            variant="ghost"
            className={cn(
              "justify-start rounded-lg px-1.5 py-0 [:hover,[data-pressed]]:bg-sidebar-accent-hover",
              state === "collapsed" && "h-9.75"
            )}
          />
        }
      >
        <Icons.logo className="size-5 rounded-md" />
        <div className="inline-flex flex-1 items-center overflow-hidden">
          <Text truncate variant="headingMd" className="mr-1">
            {name}
          </Text>
          <Icons.chevronSelector className="size-3.5 shrink-0 text-duper" />
        </div>
      </MenuTrigger>
      <MenuPopup className="min-w-57!">
        {links.group.map((group, i) => (
          <React.Fragment key={i}>
            {i > 0 && <MenuSeparator />}

            <MenuGroup>
              {group.items.map((item, i) => (
                <MenuItem
                  key={i}
                  render={
                    item.href ? (
                      <Link href={item.href} />
                    ) : (
                      <span onClick={item.action} />
                    )
                  }
                >
                  {item.name}
                </MenuItem>
              ))}
            </MenuGroup>
          </React.Fragment>
        ))}
      </MenuPopup>
    </Menu>
  )
}
