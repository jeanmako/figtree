import { Icons } from "@figtree/ui/components/icons"

export type NavAreaKey = "main" | "settings"

export type NavItem = {
  name: string
  href: string
  icon?: React.ReactNode
  badge?: number | string
  exact?: boolean
  isActive?: (pathname: string, href: string) => boolean
}

export type NavGroup = {
  name?: string
  items: NavItem[]
}

export type NavArea = {
  title: string
  backHref?: string
  content: NavGroup[]
}

export type NavAreaData = {
  slug: string
  pathname: string
  inboxCount?: number
}

export type NavAreas = Record<NavAreaKey, (data: NavAreaData) => NavArea>

export const NAV_AREAS: NavAreas = {
  main: ({ slug }) => ({
    title: "Figtree",
    content: [
      {
        items: [
          {
            name: "Home",
            href: `/`,
            icon: <Icons.home />,
            exact: true,
          },
          // {
          //   name: "Inbox",
          //   href: `/${slug}/inbox`,
          //   icon: <Icons.inbox />,
          //   badge: inboxCount,
          // },
          {
            name: "Priorities",
            href: `/${slug}/priorities`,
            icon: <Icons.cursor />,
          },
          {
            name: "Projects",
            href: `/${slug}/projects`,
            icon: <Icons.box />,
          },
          {
            name: "Proposals",
            href: `/${slug}/proposals`,
            icon: <Icons.blog />,
          },
          {
            name: "Contracts",
            href: `/${slug}/contracts`,
            icon: <Icons.contract />,
          },
          {
            name: "Contacts",
            href: `/${slug}/clients`,
            icon: <Icons.users />,
          },
          {
            name: "Companies",
            href: `/${slug}/companies`,
            icon: <Icons.building />,
          },
          {
            name: "Pipeline",
            href: `/${slug}/pipeline`,
            icon: <Icons.kanban />,
          },
          {
            name: "Services",
            href: `/${slug}/services`,
            icon: <Icons.briefcase />,
          },
          {
            name: "Invoices",
            href: `/${slug}/invoices`,
            icon: <Icons.invoice />,
          },
          {
            name: "Analytics",
            href: `/${slug}/analytics`,
            icon: <Icons.chart />,
          },
        ],
      },
    ],
  }),

  settings: ({ slug }) => ({
    title: "Back to app",
    backHref: `/${slug}`,
    content: [
      {
        name: "Workspace",
        items: [
          {
            name: "General",
            href: `/${slug}/settings`,
            icon: <Icons.layout />,
            exact: true,
          },
          {
            name: "Billing",
            href: `/${slug}/settings/billing`,
            icon: <Icons.receiptDollar />,
          },
          {
            name: "Services",
            href: `/${slug}/settings/services`,
            icon: <Icons.briefcase />,
          },
          {
            name: "Scope engine",
            href: `/${slug}/settings/scope`,
            icon: <Icons.boundary />,
          },
          {
            name: "Members",
            href: `/${slug}/settings/members`,
            icon: <Icons.users />,
          },
          {
            name: "Notifications",
            href: `/${slug}/settings/notifications`,
            icon: <Icons.bell />,
          },
          {
            name: "Applications",
            href: `/${slug}/settings/apps`,
            icon: <Icons.apps />,
          },
          {
            name: "Security",
            href: `/${slug}/settings/security`,
            icon: <Icons.key />,
          },
        ],
      },
      {
        name: "Portal",
        items: [
          {
            name: "Branding",
            href: `/${slug}/settings/branding`,
            icon: <Icons.colors />,
          },
          {
            name: "Domains",
            href: `/${slug}/settings/domains`,
            icon: <Icons.domains />,
          },
        ],
      },
    ],
  }),
}
