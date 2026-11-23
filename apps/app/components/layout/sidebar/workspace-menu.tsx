"use client"

import React from "react"
import { useParams, useRouter } from "next/navigation"
import { useQueryClient } from "@tanstack/react-query"
import { Button } from "@figtree/ui/components/button"
import { Icons } from "@figtree/ui/components/icons"
import { cn } from "@figtree/ui/lib/utils"
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@figtree/ui/components/avatar"
import {
  Menu,
  MenuPopup,
  MenuTrigger,
  MenuGroup,
  MenuSeparator,
} from "@figtree/ui/components/menu"
import {
  MenuLinkItem,
  type MenuLink,
} from "@figtree/ui/components/shared/navigation/menu-link-item"
import { Text } from "@figtree/ui/components/text"
import { useSidebar } from "@figtree/ui/components/sidebar"
import { signOut, useListOrganizations } from "@figtree/auth/auth-client"

export const WorkspaceMenu = () => {
  const { workspace: slug } = useParams<{ workspace: string }>()
  const { data: orgs, isPending } = useListOrganizations()
  const router = useRouter()
  const queryClient = useQueryClient()
  const { state } = useSidebar()

  const current = orgs?.find((o) => o.slug === slug)
  const others = orgs?.filter((o) => o.slug !== slug) ?? []

  const groups: MenuLink[][] = [
    [
      { label: "Settings", href: `/${slug}/settings` },
      { label: "Invite and manage members", href: `/${slug}/settings/members` },
    ],

    [
      {
        label: "Switch workspace",
        submenu: others.map((o) => ({
          label: o.name,
          href: `/${o.slug}`,
        })),
      },
      {
        label: "Log out",
        onClick: () =>
          void signOut({
            fetchOptions: {
              onSuccess: () => {
                queryClient.clear() // don't leak this user's cached data
                router.push("/login")
              },
            },
          }),
      },
    ],
  ].filter((g) => g.length > 0)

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
        <Avatar className="size-6">
          <AvatarImage
            src={current?.logo as string | undefined}
            alt={`${current?.name}-logo`}
          />
          <AvatarFallback name={current?.name} />
        </Avatar>
        <div className="inline-flex flex-1 items-center overflow-hidden">
          <Text truncate variant="headingSm" className="mr-1">
            {current?.name ?? (isPending ? "" : "Workspace")}
          </Text>
          <Icons.chevronSelector className="size-3.5 shrink-0 text-duper" />
        </div>
      </MenuTrigger>
      <MenuPopup className="min-w-57!">
        {groups.map((group, i) => (
          <React.Fragment key={i}>
            {i > 0 && <MenuSeparator />}
            <MenuGroup>
              {group.map((item) => (
                <MenuLinkItem key={item.href} {...item} />
              ))}
            </MenuGroup>
          </React.Fragment>
        ))}
      </MenuPopup>
    </Menu>
  )
}
