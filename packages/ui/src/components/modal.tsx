"use client"

import * as React from "react"

import { cn } from "@figtree/ui/lib/utils"
import { Button } from "@figtree/ui/components/button"
import {
  Dialog,
  DialogClose,
  DialogPopup,
  DialogTitle,
  DialogHeader,
  DialogFooter,
} from "@figtree/ui/components/dialog"
import { ScrollArea } from "@figtree/ui/components/scroll-area"
import { Icons } from "@figtree/ui/components/icons"

export interface ModalAction {
  content: string
  onAction?: () => void
  destructive?: boolean
  disabled?: boolean
  loading?: boolean
  accessibilityLabel?: string
}

export interface ModalProps {
  open: boolean
  onClose: () => void
  title: React.ReactNode
  titleHidden?: boolean
  activator?: React.ReactElement
  children?: React.ReactNode
  footer?: React.ReactNode
  primaryAction?: ModalAction
  secondaryActions?: ModalAction[]
}

function Modal({
  open,
  onClose,
  title,
  titleHidden = false,
  activator,
  children,
  footer,
  primaryAction,
  secondaryActions,
}: ModalProps) {
  const hasActions = Boolean(primaryAction || secondaryActions?.length)

  return (
    <>
      {activator}

      <Dialog
        open={open}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) onClose()
        }}
      >
        <DialogPopup
          showCloseButton={false}
          className="flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden p-0"
        >
          <ModalHeader title={title} titleHidden={titleHidden} />

          <ScrollArea className="min-h-0 flex-1">
            <div className="min-w-0">{children}</div>
          </ScrollArea>

          {(footer || hasActions) && (
            <ModalFooter
              primaryAction={primaryAction}
              secondaryActions={secondaryActions}
            >
              {footer}
            </ModalFooter>
          )}
        </DialogPopup>
      </Dialog>
    </>
  )
}

function ModalHeader({
  title,
  titleHidden,
}: {
  title: React.ReactNode
  titleHidden: boolean
}) {
  const closeButton = (
    <DialogClose
      aria-label="Close"
      render={<Button size="icon" variant="ghost" />}
      className="absolute inset-e-2 top-2 z-10 [:hover,[data-pressed]]:bg-thumb"
    >
      <Icons.x aria-hidden="true" />
    </DialogClose>
  )

  if (titleHidden || !title) {
    return (
      <>
        {title ? <DialogTitle className="sr-only">{title}</DialogTitle> : null}
        <div className="absolute inset-e-4 top-4 z-10">{closeButton}</div>
      </>
    )
  }

  return (
    <DialogHeader>
      <DialogTitle className="text-sm leading-5 font-semibold wrap-break-word">
        {title}
      </DialogTitle>

      {closeButton}
    </DialogHeader>
  )
}

function ModalFooter({
  primaryAction,
  secondaryActions,
  children,
}: {
  primaryAction?: ModalAction
  secondaryActions?: ModalAction[]
  children?: React.ReactNode
}) {
  const hasActions = Boolean(primaryAction || secondaryActions?.length)

  return (
    <DialogFooter>
      {children ? <div>{children}</div> : null}

      {hasActions && (
        <div className="ms-auto flex items-center gap-2">
          {secondaryActions?.map((action, index) => (
            <ActionButton key={index} action={action} />
          ))}

          {primaryAction && <ActionButton action={primaryAction} primary />}
        </div>
      )}
    </DialogFooter>
  )
}

function ActionButton({
  action,
  primary = false,
}: {
  action: ModalAction
  primary?: boolean
}) {
  const {
    content,
    onAction,
    destructive,
    disabled,
    loading,
    accessibilityLabel,
  } = action

  return (
    <Button
      variant={destructive ? "destructive" : primary ? "default" : "outline"}
      onClick={() => onAction?.()}
      disabled={disabled || loading}
      aria-label={accessibilityLabel}
      aria-busy={loading || undefined}
    >
      {content}
    </Button>
  )
}

export interface ModalSectionProps {
  children?: React.ReactNode
  flush?: boolean
  subdued?: boolean
}

function ModalSection({
  children,
  flush = false,
  subdued = false,
}: ModalSectionProps) {
  return (
    <section
      className={cn(
        "not-last-of-type:border-b",
        flush ? "p-0" : "p-4",
        subdued && "bg-muted"
      )}
    >
      {children}
    </section>
  )
}

Modal.Section = ModalSection

export { Modal, ModalSection }
