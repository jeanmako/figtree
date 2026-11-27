import { Icons } from "@figtree/ui/components/icons"
import type { NavigationSectionProps } from "@figtree/ui/components/shared/navigation"

export type SidebarArea = {
  title: string
  backHref?: string
  sections: NavigationSectionProps[]
  footer: NavigationSectionProps
}

export type SidebarData = {
  slug: string
  inboxCount?: number
}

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

export const getAppSidebar = ({ slug }: SidebarData): SidebarArea => ({
  title: "Figtree",
  footer: workspaceFooter(slug),
  sections: [
    {
      items: [
        {
          label: "Home",
          url: `/${slug}`,
          icon: Icons.home,
          exactMatch: true,
        },
        {
          label: "Priorities",
          url: `/${slug}/priorities`,
          icon: Icons.cursor,
        },
        {
          label: "Clients",
          url: `/${slug}/clients`,
          icon: Icons.users,
          subNavigationItems: [
            {
              label: "Companies",
              url: `/${slug}/clients/companies`,
            },
          ],
        },
        {
          label: "Commitments",
          url: `/${slug}/commitments`,
          icon: Icons.contract,
        },
        {
          label: "Scope Changes",
          url: `/${slug}/scope-changes`,
          icon: Icons.boundary,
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
          label: "Services",
          url: `/${slug}/services`,
          icon: Icons.briefcase,
        },
        {
          label: "Pipeline",
          url: `/${slug}/pipeline`,
          icon: Icons.kanban,
        },
        {
          label: "Finance",
          url: `/${slug}/finance`,
          icon: Icons.bank,
          subNavigationItems: [
            {
              label: "Invoices",
              url: `/${slug}/finances/invoices`,
            },
          ],
        },
        {
          label: "Analytics",
          url: `/${slug}/analytics`,
          icon: Icons.chart,
          subNavigationItems: [
            {
              label: "Reports",
              url: `/${slug}/analytics/reports`,
            },
          ],
        },
      ],
    },
  ],
})

export const getSettingsSidebar = ({ slug }: SidebarData): SidebarArea => ({
  title: "Settings",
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
})
