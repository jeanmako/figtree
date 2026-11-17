// menu-link-item.tsx
"use client"

import * as React from "react"
import { Icons } from "@figtree/ui/components/icons"
import {
  MenuItem,
  MenuShortcut,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
} from "@figtree/ui/components/menu"

interface MenuLinkBase {
  label: string
  /** Without it the item renders as a button. */
  href?: string
  /** Open `href` in a new tab. */
  external?: boolean
  icon?: React.ElementType
  disabled?: boolean
  accessibilityLabel?: string
  onClick?: () => void
}

interface SubmenuItem extends MenuLinkBase {
  /** Shows a check at the end, e.g. for the current workspace. */
  selected?: boolean
}

interface MenuLink extends MenuLinkBase {
  /** Destructive styling, e.g. for "Delete workspace". */
  destructive?: boolean
  /** Hint shown at the end of the item, e.g. "⌘K". Ignored with a submenu. */
  shortcut?: string
  selected?: boolean
  /** Turns the item into a submenu trigger. */
  submenu?: SubmenuItem[]
}

const MenuLinkContext = React.createContext<{
  LinkComponent: React.ElementType
}>({ LinkComponent: "a" })

interface MenuLinkProviderProps {
  /** Component used for links, for example `next/link`. Defaults to `"a"`. */
  linkComponent?: React.ElementType
  children: React.ReactNode
}

function MenuLinkProvider({
  linkComponent = "a",
  children,
}: MenuLinkProviderProps) {
  const value = React.useMemo(
    () => ({ LinkComponent: linkComponent }),
    [linkComponent]
  )
  return (
    <MenuLinkContext.Provider value={value}>
      {children}
    </MenuLinkContext.Provider>
  )
}

const externalProps = (external?: boolean) =>
  external ? { target: "_blank", rel: "noopener noreferrer" } : {}

function MenuLeaf({
  label,
  href,
  external,
  icon: Icon,
  disabled,
  accessibilityLabel,
  destructive,
  shortcut,
  selected,
  onClick,
}: MenuLink) {
  const { LinkComponent } = React.useContext(MenuLinkContext)

  return (
    <MenuItem
      render={
        href != null ? (
          <LinkComponent
            href={href}
            tabIndex={disabled ? -1 : undefined}
            {...externalProps(external)}
          />
        ) : undefined
      }
      // `disabled` is only valid on a real <button>; links use aria-disabled.
      disabled={href == null ? disabled : undefined}
      aria-disabled={disabled || undefined}
      variant={destructive ? "destructive" : undefined}
      aria-label={accessibilityLabel}
      aria-current={selected && href != null ? "true" : undefined}
      onClick={onClick}
    >
      {Icon ? <Icon aria-hidden /> : null}
      <span className="flex-1 truncate">{label}</span>
      {selected ? <Icons.checkCircle aria-hidden className="size-3.5" /> : null}
      {shortcut ? <MenuShortcut>{shortcut}</MenuShortcut> : null}
    </MenuItem>
  )
}

function MenuLinkItem(props: MenuLink) {
  const { submenu, label, icon: Icon, disabled, accessibilityLabel } = props

  if (submenu == null) return <MenuLeaf {...props} />

  // A submenu with nothing in it is a dead end: show it, but disabled.
  const isEmpty = submenu.length === 0

  return (
    <MenuSub>
      <MenuSubTrigger
        disabled={disabled || isEmpty}
        aria-label={accessibilityLabel}
      >
        {Icon ? <Icon aria-hidden /> : null}
        <span className="flex-1 truncate">{label}</span>
      </MenuSubTrigger>
      <MenuSubPopup className="min-w-36!">
        {submenu.map((item) => (
          <MenuLeaf key={item.href} {...item} />
        ))}
      </MenuSubPopup>
    </MenuSub>
  )
}

export { MenuLinkItem, MenuLinkProvider }
export type { MenuLink, MenuLinkProviderProps, SubmenuItem }
