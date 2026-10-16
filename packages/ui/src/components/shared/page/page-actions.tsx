"use client"

import * as React from "react"
import { Button } from "@figtree/ui/components/button"
import { Spinner } from "@figtree/ui/components/spinner"
import { Icons } from "@figtree/ui/components/icons"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@figtree/ui/components/menu"

/** A single page-level action. */
interface PageAction {
  /** Button or menu item text. */
  content?: string
  /** Accessible label when the visible text isn't enough. */
  accessibilityLabel?: string
  /** Called when the action is activated. Needs a client parent. */
  onAction?: () => void
  /** Makes the action a link. */
  url?: string
  /** Open `url` in a new tab. */
  external?: boolean
  /**
   * Custom element to render, for example `<Link href="/x" />` from
   * `next/link`. Takes precedence over `url`.
   */
  render?: React.ReactElement
  /** Not available right now. */
  disabled?: boolean
  /** Shows a spinner and blocks activation. */
  loading?: boolean
  /** Styles the action as destructive. */
  destructive?: boolean
  /** Icon shown before the text. */
  icon?: React.ReactNode
  /** Tooltip shown on hover and focus. Buttons only. */
  helpText?: string
}

interface PagePrimaryAction extends PageAction {
  /** Gives the action primary emphasis. Defaults to `true`. */
  primary?: boolean
}

interface PageActionGroup {
  /** Text of the menu button, and the section label when rolled up. */
  title: string
  actions: PageAction[]
  /** Icon shown before the title. */
  icon?: React.ReactNode
  /** Disables the whole group. */
  disabled?: boolean
}

/** Back link. A subset of `PageAction`; `helpText` becomes the tooltip. */
type PageBackAction = Pick<
  PageAction,
  "content" | "accessibilityLabel" | "onAction" | "url" | "render" | "helpText"
>

/**
 * True for a plain props object, false for anything React renders. This is how
 * `Page` tells `primaryAction={{ content: "Save" }}` from
 * `primaryAction={<Button />}`.
 */
function isPropsObject<T>(value: T | React.ReactNode): value is T {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    !React.isValidElement(value)
  )
}

function hasContent(node: React.ReactNode): boolean {
  if (node == null || typeof node === "boolean" || node === "") return false
  if (Array.isArray(node)) return node.some(hasContent)
  return true
}

/** True for a non-empty array of action descriptors (not an array of nodes). */
function isActionList(value: unknown): value is PageAction[] {
  return Array.isArray(value) && value.length > 0 && value.every(isPropsObject)
}

function getRender(action: PageAction): React.ReactElement | undefined {
  if (action.render) return action.render
  if (!action.url) return undefined
  return (
    <a
      href={action.url}
      {...(action.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    />
  )
}

type ButtonVariant = React.ComponentProps<typeof Button>["variant"]

function PageActionButton({
  action,
  variant = "ghost",
}: {
  action: PageAction
  variant?: ButtonVariant
}) {
  const render = getRender(action)

  return (
    <Button
      variant={action.destructive ? "destructive" : variant}
      disabled={action.disabled || action.loading}
      aria-label={action.accessibilityLabel}
      aria-busy={action.loading || undefined}
      tooltip={action.helpText}
      onClick={action.onAction}
      render={render}
    >
      {action.loading ? <Spinner aria-hidden /> : action.icon}
      {action.content}
    </Button>
  )
}

/** The page's main action. `primary: false` drops it to secondary emphasis. */
function PrimaryActionButton({ action }: { action: PagePrimaryAction }) {
  const { primary = true, ...rest } = action
  return (
    <PageActionButton action={rest} variant={primary ? "default" : "ghost"} />
  )
}

function ActionMenuItem({
  action,
  disabled,
}: {
  action: PageAction
  disabled?: boolean
}) {
  return (
    <DropdownMenuItem
      variant={action.destructive ? "destructive" : undefined}
      disabled={disabled || action.disabled || action.loading}
      aria-label={action.accessibilityLabel}
      onClick={action.onAction}
      render={getRender(action)}
    >
      {action.icon}
      {action.content}
    </DropdownMenuItem>
  )
}

/** One group as its own menu button, shown at `@lg` and wider. */
function ActionGroupMenu({ group }: { group: PageActionGroup }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label={group.title}
            tooltip={group.title}
            disabled={group.disabled}
          />
        }
      >
        <Icons.ellipsis aria-hidden />
        <span className="sr-only">{group.title}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          {group.actions.map((action, index) => (
            <ActionMenuItem
              key={action.content ?? `group-action-${index}`}
              action={action}
            />
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Everything in one menu: loose actions first, then each group as a section. */
function ActionRollupMenu({
  actions,
  groups,
  label,
}: {
  actions: PageAction[]
  groups: PageActionGroup[]
  label: string
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label={label}
            tooltip={label}
          />
        }
      >
        <Icons.ellipsis aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {actions.length > 0 ? (
          <DropdownMenuGroup>
            {actions.map((action, index) => (
              <ActionMenuItem
                key={action.content ?? `rollup-action-${index}`}
                action={action}
              />
            ))}
          </DropdownMenuGroup>
        ) : null}
        {groups.map((group, index) => (
          <React.Fragment key={group.title}>
            {actions.length > 0 || index > 0 ? <DropdownMenuSeparator /> : null}
            <DropdownMenuGroup>
              <DropdownMenuLabel>{group.title}</DropdownMenuLabel>
              {group.actions.map((action, actionIndex) => (
                <ActionMenuItem
                  key={action.content ?? `${group.title}-${actionIndex}`}
                  action={action}
                  disabled={group.disabled}
                />
              ))}
            </DropdownMenuGroup>
          </React.Fragment>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * Secondary actions and groups. Inline buttons and group menus at `@lg` and
 * wider, one rolled-up menu below. Relies on `Page` being a `@container`.
 */
function PageSecondaryActions({
  actions = [],
  groups = [],
  rollupLabel,
}: {
  actions?: PageAction[]
  groups?: PageActionGroup[]
  rollupLabel: string
}) {
  if (actions.length === 0 && groups.length === 0) return null

  return (
    <>
      <div
        data-slot="page-secondary-actions"
        className="hidden items-center gap-1 @lg:flex"
      >
        {actions.map((action, index) => (
          <PageActionButton
            key={action.content ?? `secondary-action-${index}`}
            action={action}
          />
        ))}
        {groups.map((group) => (
          <ActionGroupMenu key={group.title} group={group} />
        ))}
      </div>
      <div data-slot="page-action-rollup" className="@lg:hidden">
        <ActionRollupMenu
          actions={actions}
          groups={groups}
          label={rollupLabel}
        />
      </div>
    </>
  )
}

export {
  ActionGroupMenu,
  PageActionButton,
  PageSecondaryActions,
  PrimaryActionButton,
  isActionList,
  hasContent,
  isPropsObject,
}
export type { PageAction, PageActionGroup, PageBackAction, PagePrimaryAction }
