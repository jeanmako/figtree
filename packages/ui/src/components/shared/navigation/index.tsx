"use client"

/**
 *      <SidebarProvider>
 *        <Navigation location={pathname} linkComponent={Link}>
 *          <NavigationSection
 *            items={[
 *              { label: "Home", url: "/", icon: HomeIcon, exactMatch: true },
 *              { label: "Orders", url: "/orders", icon: InboxIcon, badge: "15" },
 *              {
 *                label: "Products",
 *                url: "/products",
 *                icon: TagIcon,
 *                subNavigationItems: [
 *                  { label: "Collections", url: "/products/collections" },
 *                  { label: "Inventory", url: "/products/inventory" },
 *                ],
 *              },
 *            ]}
 *          />
 *        </Navigation>
 *        <SidebarInset>...</SidebarInset>
 *      </SidebarProvider>
 *
 */

import * as React from "react"

import {
  Collapsible,
  CollapsiblePanel,
} from "@figtree/ui/components/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
  useSidebar,
} from "@figtree/ui/components/sidebar"
import { cn } from "@figtree/ui/lib/utils"

interface SubNavigationItem {
  label: string
  url: string
  /** Match only when the location equals `url`, not when it starts with it. */
  exactMatch?: boolean
  disabled?: boolean
  onClick?: () => void
}

interface SecondaryAction {
  /** Required: the action is an icon button with no visible text. */
  accessibilityLabel: string
  icon: React.ElementType
  /** Makes the action a link. Opens in a new tab. */
  url?: string
  onClick?: () => void
}

interface NavigationItemProps {
  label: string
  /** Where the item links to. Without it the item renders as a button. */
  url?: string
  /** Match only when the location equals `url`, not when it starts with it. */
  exactMatch?: boolean
  /** Open `url` in a new tab. */
  external?: boolean
  icon?: React.ElementType
  /** Shown as a pill at the end of the item, for example `"15"` or `"New"`. */
  badge?: React.ReactNode
  disabled?: boolean
  accessibilityLabel?: string
  /** Overrides URL matching. */
  selected?: boolean
  /** An icon button at the end of the item. */
  secondaryAction?: SecondaryAction
  /** Reveal `secondaryAction` only on hover or focus. */
  displayActionsOnHover?: boolean
  subNavigationItems?: SubNavigationItem[]
  onClick?: () => void
}

interface NavigationSectionProps {
  items: NavigationItemProps[]
  /** Text shown above the section. */
  title?: string
  /** Draw a line above the section. */
  separator?: boolean
  /** An icon button at the end of the section title. */
  action?: {
    icon: React.ElementType
    accessibilityLabel: string
    onClick: () => void
  }
}

interface NavigationProps extends Omit<
  React.ComponentProps<typeof Sidebar>,
  "children"
> {
  /** The current location. Items compare their URLs against it. */
  location: string
  children?: React.ReactNode
  /** Fills the sidebar header, for example a workspace switcher or logo. */
  contextControl?: React.ReactNode
  /** Fills the sidebar footer, for example a user menu. */
  footer?: React.ReactNode
  /** Component used for links, for example `next/link`. Defaults to `"a"`. */
  linkComponent?: React.ElementType
  /** Label of the navigation landmark. */
  ariaLabel?: string
}

const NavigationContext = React.createContext<{
  location: string
  LinkComponent: React.ElementType
}>({ location: "", LinkComponent: "a" })

const withTrailingSlash = (path: string) =>
  path.endsWith("/") ? path : `${path}/`

const barePath = (path: string) => path.split(/[?#]/)[0]

/**
 * Whether `location` is at `url`. The trailing slash keeps `/products` from
 * matching `/products-archive`.
 */
function isMatch(location: string, url?: string, exactMatch?: boolean) {
  if (url == null || url.startsWith("#")) return false

  const path = withTrailingSlash(barePath(location) as string)
  const target = withTrailingSlash(barePath(url) as string)
  return exactMatch ? path === target : path.startsWith(target)
}

const externalProps = (external?: boolean) =>
  external ? { target: "_blank", rel: "noopener noreferrer" } : {}

function NavigationItem({
  label,
  url,
  exactMatch,
  external,
  icon: Icon,
  badge,
  disabled,
  accessibilityLabel,
  selected,
  secondaryAction,
  displayActionsOnHover,
  subNavigationItems = [],
  onClick,
}: NavigationItemProps) {
  const { location, LinkComponent } = React.useContext(NavigationContext)
  const { isMobile } = useSidebar()

  const hasSubItems = subNavigationItems.length > 0
  const hasAction = secondaryAction != null
  const hasBadge = badge != null
  const ActionIcon = secondaryAction?.icon

  const active = selected ?? isMatch(location, url, exactMatch)
  const hasActiveChild = subNavigationItems.some((item) =>
    isMatch(location, item.url, item.exactMatch)
  )

  // Mobile: a tap on a parent toggles its sub items instead of navigating. The
  // override is dropped on navigation (resetting state while rendering, keyed on
  // the location, avoids an effect and the flash a post-render reset would cause).
  const [manualOpen, setManualOpen] = React.useState<boolean>()
  const [seenLocation, setSeenLocation] = React.useState(location)
  if (seenLocation !== location) {
    setSeenLocation(location)
    setManualOpen(undefined)
  }
  const open = manualOpen ?? (active || hasActiveChild)

  const content = (
    <>
      <SidebarMenuButton
        // The highlight sits on the sub item when one is active.
        isActive={active && !hasActiveChild}
        tooltip={label}
        render={
          url != null ? (
            <LinkComponent
              href={url}
              tabIndex={disabled ? -1 : undefined}
              {...externalProps(external)}
            />
          ) : undefined
        }
        // `disabled` is only valid on a real <button>; links use aria-disabled.
        disabled={url == null ? disabled : undefined}
        aria-disabled={disabled || undefined}
        aria-label={accessibilityLabel}
        aria-current={
          active && !hasActiveChild && url != null ? "page" : undefined
        }
        aria-expanded={hasSubItems ? open : undefined}
        onClick={(event: React.MouseEvent<HTMLElement>) => {
          if (hasSubItems && isMobile) {
            event.preventDefault()
            setManualOpen(!open)
          }
          onClick?.()
        }}
        // Keep the label clear of the badge and the action.
        className={cn(
          "data-active:font-semibold",
          hasAction && "pr-8",
          hasBadge && "pr-10",
          hasAction && hasBadge && "pr-16"
        )}
      >
        {Icon ? <Icon aria-hidden /> : null}
        <span>{label}</span>
      </SidebarMenuButton>

      {secondaryAction && ActionIcon ? (
        <SidebarMenuAction
          render={
            secondaryAction.url ? (
              <LinkComponent
                href={secondaryAction.url}
                {...externalProps(true)}
              />
            ) : undefined
          }
          aria-label={secondaryAction.accessibilityLabel}
          aria-disabled={disabled || undefined}
          tabIndex={disabled ? -1 : undefined}
          showOnHover={displayActionsOnHover}
          onClick={secondaryAction.onClick}
        >
          <ActionIcon aria-hidden />
        </SidebarMenuAction>
      ) : null}

      {hasBadge ? (
        <SidebarMenuBadge
          className={cn("bg-foreground/8", hasAction && "right-7")}
        >
          {badge}
        </SidebarMenuBadge>
      ) : null}

      {hasSubItems ? (
        <CollapsiblePanel className="w-full">
          <SidebarMenuSub variant="connected">
            {subNavigationItems.map((item) => {
              const itemActive = isMatch(location, item.url, item.exactMatch)

              return (
                <SidebarMenuSubItem key={item.label}>
                  <SidebarMenuSubButton
                    isActive={itemActive}
                    render={
                      <LinkComponent
                        href={item.url}
                        tabIndex={item.disabled ? -1 : undefined}
                      />
                    }
                    aria-disabled={item.disabled || undefined}
                    aria-current={itemActive ? "page" : undefined}
                    onClick={item.onClick}
                  >
                    <span>{item.label}</span>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              )
            })}
          </SidebarMenuSub>
        </CollapsiblePanel>
      ) : null}
    </>
  )

  return hasSubItems ? (
    <Collapsible render={<SidebarMenuItem />} open={open}>
      {content}
    </Collapsible>
  ) : (
    <SidebarMenuItem>{content}</SidebarMenuItem>
  )
}

function NavigationSection({
  title,
  items,
  action,
  separator,
}: NavigationSectionProps) {
  const ActionIcon = action?.icon

  return (
    <>
      {separator ? <SidebarSeparator /> : null}
      <SidebarGroup>
        {title ? <SidebarGroupLabel>{title}</SidebarGroupLabel> : null}
        {action && ActionIcon ? (
          <SidebarGroupAction
            aria-label={action.accessibilityLabel}
            onClick={action.onClick}
          >
            <ActionIcon aria-hidden />
          </SidebarGroupAction>
        ) : null}
        <SidebarGroupContent>
          <SidebarMenu>
            {items.map((item) => (
              <NavigationItem key={item.label} {...item} />
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </>
  )
}

function NavigationRoot({
  location,
  children,
  contextControl,
  footer,
  linkComponent = "a",
  ariaLabel = "Main navigation",
  ...sidebarProps
}: NavigationProps) {
  const { isMobile, setOpenMobile } = useSidebar()

  // Close the drawer after navigating, not on every click.
  const previousLocation = React.useRef(location)
  React.useEffect(() => {
    if (previousLocation.current === location) return
    previousLocation.current = location
    if (isMobile) setOpenMobile(false)
  }, [location, isMobile, setOpenMobile])

  const context = React.useMemo(
    () => ({ location, LinkComponent: linkComponent }),
    [location, linkComponent]
  )

  return (
    <NavigationContext.Provider value={context}>
      <Sidebar {...sidebarProps}>
        {contextControl ? (
          <SidebarHeader>{contextControl}</SidebarHeader>
        ) : null}
        <SidebarContent
          role="navigation"
          aria-label={ariaLabel}
          className="px-3"
        >
          {children}
        </SidebarContent>
        {footer ? <SidebarFooter>{footer}</SidebarFooter> : null}
      </Sidebar>
    </NavigationContext.Provider>
  )
}

/** `Navigation`, with `Navigation.Item` and `Navigation.Section` as in Polaris. */
const Navigation = Object.assign(NavigationRoot, {
  Item: NavigationItem,
  Section: NavigationSection,
})

export { Navigation, NavigationItem, NavigationSection, isMatch }
export type {
  NavigationItemProps,
  NavigationProps,
  NavigationSectionProps,
  SecondaryAction,
  SubNavigationItem,
}
