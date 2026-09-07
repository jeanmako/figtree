"use client"

import * as React from "react"
import { Button } from "@figtree/ui/components/button"
import { Separator } from "@figtree/ui/components/separator"
import { Icons } from "@figtree/ui/components/icons"
import {
  Menu,
  MenuPopup,
  MenuItem,
  MenuTrigger,
} from "@figtree/ui/components/menu"
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@figtree/ui/components/alert-dialog"
import { cn } from "@figtree/ui/lib/utils"
import { Spinner } from "@figtree/ui/components/spinner"

export interface SelectionAction<TData> {
  id: string
  label?: string
  tooltip?: string
  icon?: React.ReactNode
  onClick: (rows: TData[]) => void | Promise<void>
  variant?: "default" | "destructive"
  disabled?: boolean
  confirm?: {
    title: string
    description: string
  }
}

export interface SelectionActionGroup<TData> {
  /** Optional label — used as the React key, and as a section label in the overflow menu */
  name?: string
  /** Renders the entire group inside the "..." menu instead of inline */
  overflow?: boolean
  actions: SelectionAction<TData>[]
}

export interface SelectionToolbarProps<TData> {
  count: number
  onClear: () => void
  groups: SelectionActionGroup<TData>[]
  /** Only needed if actions require full records rather than ids */
  selectedRows?: TData[]
  className?: string
}

export function SelectionToolbar<TData>({
  count,
  onClear,
  groups,
  selectedRows = [],
  className,
}: SelectionToolbarProps<TData>) {
  const [pendingId, setPendingId] = React.useState<string | null>(null)
  const [confirmAction, setConfirmAction] =
    React.useState<SelectionAction<TData> | null>(null)

  // Visibility is derived from count, not stored — see design discussion.
  if (count === 0) return null

  const renderableGroups = groups.filter((g) => g.actions.length > 0)

  async function runAction(action: SelectionAction<TData>) {
    setPendingId(action.id)
    try {
      await action.onClick(selectedRows)
    } finally {
      setPendingId(null)
    }
  }

  function handleTrigger(action: SelectionAction<TData>) {
    if (action.disabled || pendingId) return
    if (action.confirm) {
      setConfirmAction(action)
      return
    }
    void runAction(action)
  }

  return (
    <>
      <div
        role="toolbar"
        aria-label="Bulk actions"
        className={cn(
          "absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-x-2",
          "h-11 rounded-xl bg-super p-1.5 text-background shadow-button",
          "animate-in duration-200 fade-in slide-in-from-bottom-2",
          className
        )}
      >
        <Button
          variant="ghost"
          size="lg"
          onClick={onClear}
          aria-label="Clear selection"
          className="rounded-lg border border-dashed border-background/20 px-2 hover:bg-subtle"
        >
          <span className="relative inline-flex items-center justify-center rounded-sm bg-platinum/10 px-1 text-xs leading-4 font-medium tracking-snug text-input tabular-nums">
            {count}
          </span>
          <span className="truncate text-sm leading-5 tracking-snug text-input">
            Selected
          </span>
          <Icons.x className="size-3.25" />
        </Button>

        <Separator orientation="vertical" className="h-full bg-background/20" />

        {renderableGroups.map((group, groupIndex) => (
          <React.Fragment key={group.name ?? groupIndex}>
            {groupIndex > 0 && (
              <Separator
                orientation="vertical"
                className="h-full bg-background/20"
              />
            )}

            {group.overflow ? (
              <Menu>
                <MenuTrigger
                  render={
                    <Button
                      variant="inverse"
                      size="icon-lg"
                      aria-label={group.name ?? "More actions"}
                      tooltip={group.name ?? "More actions"}
                      disabled={pendingId !== null}
                      className="rounded-lg"
                    />
                  }
                >
                  <Icons.ellipsis className="size-4" />
                </MenuTrigger>
                <MenuPopup align="center" className="w-64">
                  {group.actions.map((action) => (
                    <MenuItem
                      key={action.id}
                      disabled={action.disabled || pendingId !== null}
                      onSelect={() => handleTrigger(action)}
                      className={cn(
                        "gap-x-2",
                        action.variant === "destructive" &&
                          "text-destructive focus:text-destructive"
                      )}
                    >
                      {action.icon}
                      {action.label}
                    </MenuItem>
                  ))}
                </MenuPopup>
              </Menu>
            ) : (
              group.actions.map((action) => (
                <Button
                  key={action.id}
                  variant="inverse"
                  size={action.label ? "lg" : "icon-lg"}
                  className={cn(
                    "-ms-0.5 gap-1.5 rounded-lg px-2.5 text-sm font-medium! text-foreground-inverse [&_svg]:text-input",
                    action.variant === "destructive" &&
                      "text-destructive hover:text-destructive [&_svg]:text-destructive"
                  )}
                  disabled={action.disabled || pendingId !== null}
                  onClick={() => handleTrigger(action)}
                  tooltip={action.tooltip && <span>{action.tooltip}</span>}
                  aria-label={action.label}
                >
                  {pendingId === action.id ? (
                    <Spinner />
                  ) : (
                    <>
                      {action.icon} {action.label && action.label}
                    </>
                  )}
                </Button>
              ))
            )}
          </React.Fragment>
        ))}
      </div>

      <AlertDialog
        open={confirmAction !== null}
        onOpenChange={(open) => !open && setConfirmAction(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{confirmAction?.confirm?.title}</AlertDialogTitle>
            <AlertDialogDescription>
              {confirmAction?.confirm?.description}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose onClick={() => setConfirmAction(null)}>
              Cancel
            </AlertDialogClose>
            <AlertDialogClose
              onClick={() => {
                if (confirmAction) void runAction(confirmAction)
                setConfirmAction(null)
              }}
              className={cn(
                confirmAction?.variant === "destructive" &&
                  "bg-destructive text-destructive-foreground hover:bg-destructive/90"
              )}
            >
              {confirmAction?.label}
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
