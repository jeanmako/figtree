import { Icons } from "@figtree/ui/components/icons"
import type { NavigationSectionProps } from "@figtree/ui/components/shared/navigation"

export type NavAreaKey = "main" | "settings"

export type NavArea = {
  title: string
  backHref?: string
  /** Sections for the scrolling part of the sidebar. */
  sections: NavigationSectionProps[]
  /** Section pinned to the bottom of the sidebar. */
  footer: NavigationSectionProps
}

export type NavAreaData = {
  slug: string
  inboxCount?: number
}

export type NavAreas = Record<NavAreaKey, (data: NavAreaData) => NavArea>

/** Shown at the bottom of every area. */
const workspaceFooter = (slug: string): NavigationSectionProps => ({
  items: [
    {
      label: "Settings",
      url: `/${slug}/settings`,
      icon: Icons.settings,
    },
    {
      label: "Invite your team",
      url: `/${slug}/members`,
      icon: Icons.users,
    },
  ],
})

export const NAV_AREAS: NavAreas = {
  main: ({ slug }) => ({
    title: "Figtree",
    footer: workspaceFooter(slug),
    sections: [
      {
        items: [
          {
            label: "Home",
            url: `/`,
            icon: Icons.home,
            exactMatch: true,
            subNavigationItems: [
              { label: "Collections", url: "/products/collections" },
              { label: "Brands", url: "/products/brands" },
              { label: "Inventory", url: "/products/inventory" },
            ],
          },
          // {
          //   label: "Inbox",
          //   url: `/${slug}/inbox`,
          //   icon: Icons.inbox,
          //   badge: inboxCount,
          // },
          {
            label: "Priorities",
            url: `/${slug}/priorities`,
            icon: Icons.cursor,
          },
          {
            label: "Projects",
            url: `/${slug}/projects`,
            icon: Icons.box,
          },
          {
            label: "Proposals",
            url: `/${slug}/proposals`,
            icon: Icons.blog,
          },
          {
            label: "Contracts",
            url: `/${slug}/contracts`,
            icon: Icons.contract,
          },
          {
            label: "Contacts",
            url: `/${slug}/clients`,
            icon: Icons.users,
          },
          {
            label: "Companies",
            url: `/${slug}/companies`,
            icon: Icons.building,
          },
          {
            label: "Pipeline",
            url: `/${slug}/pipeline`,
            icon: Icons.kanban,
          },
          {
            label: "Services",
            url: `/${slug}/services`,
            icon: Icons.briefcase,
          },
          {
            label: "Invoices",
            url: `/${slug}/invoices`,
            icon: Icons.invoice,
          },
          {
            label: "Analytics",
            url: `/${slug}/analytics`,
            icon: Icons.chart,
          },
        ],
      },
    ],
  }),

  settings: ({ slug }) => ({
    title: "Back to app",
    backHref: `/${slug}`,
    footer: workspaceFooter(slug),
    sections: [
      {
        title: "Workspace",
        items: [
          {
            label: "General",
            url: `/${slug}/settings`,
            icon: Icons.layout,
            exactMatch: true,
          },
          {
            label: "Billing",
            url: `/${slug}/settings/billing`,
            icon: Icons.receiptDollar,
          },
          {
            label: "Services",
            url: `/${slug}/settings/services`,
            icon: Icons.briefcase,
          },
          {
            label: "Scope engine",
            url: `/${slug}/settings/scope`,
            icon: Icons.boundary,
          },
          {
            label: "Members",
            url: `/${slug}/settings/members`,
            icon: Icons.users,
          },
          {
            label: "Notifications",
            url: `/${slug}/settings/notifications`,
            icon: Icons.bell,
          },
          {
            label: "Applications",
            url: `/${slug}/settings/apps`,
            icon: Icons.apps,
          },
          {
            label: "Security",
            url: `/${slug}/settings/security`,
            icon: Icons.key,
          },
        ],
      },
      {
        title: "Portal",
        items: [
          {
            label: "Branding",
            url: `/${slug}/settings/branding`,
            icon: Icons.colors,
          },
          {
            label: "Domains",
            url: `/${slug}/settings/domains`,
            icon: Icons.domains,
          },
        ],
      },
    ],
  }),
}
