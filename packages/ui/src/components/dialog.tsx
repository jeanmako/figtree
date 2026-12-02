"use client"

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { textVariants } from "@figtree/ui/components/text"
import { XIcon } from "lucide-react"
import type React from "react"

import { cn } from "@figtree/ui/lib/utils"
import { Button } from "@figtree/ui/components/button"
import { ScrollArea } from "@figtree/ui/components/scroll-area"

export const DialogCreateHandle: typeof DialogPrimitive.createHandle =
  DialogPrimitive.createHandle

export const Dialog: typeof DialogPrimitive.Root = DialogPrimitive.Root

export const DialogPortal: typeof DialogPrimitive.Portal =
  DialogPrimitive.Portal

export function DialogTrigger(
  props: DialogPrimitive.Trigger.Props
): React.ReactElement {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

export function DialogClose(
  props: DialogPrimitive.Close.Props
): React.ReactElement {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

export function DialogBackdrop({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props): React.ReactElement {
  return (
    <DialogPrimitive.Backdrop
      className={cn(
        "fixed inset-0 z-25 bg-black/25 transition-all duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0",
        className
      )}
      data-slot="dialog-backdrop"
      {...props}
    />
  )
}

export function DialogViewport({
  className,
  ...props
}: DialogPrimitive.Viewport.Props): React.ReactElement {
  return (
    <DialogPrimitive.Viewport
      className={cn(
        "fixed inset-0 z-30 grid grid-rows-[1fr_auto_2fr] justify-items-center p-4",
        className
      )}
      data-slot="dialog-viewport"
      {...props}
    />
  )
}

export function DialogPopup({
  className,
  children,
  showCloseButton = true,
  bottomStickOnMobile = true,
  closeProps,
  portalProps,
  ...props
}: DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean
  bottomStickOnMobile?: boolean
  closeProps?: DialogPrimitive.Close.Props
  portalProps?: DialogPrimitive.Portal.Props
}): React.ReactElement {
  return (
    <DialogPortal {...portalProps}>
      <DialogBackdrop />

      <DialogViewport
        className={cn(
          bottomStickOnMobile && "max-sm:grid-rows-[1fr_auto] max-sm:pt-12"
        )}
      >
        <DialogPrimitive.Popup
          className={cn(
            "relative row-start-2 flex max-h-full min-h-0 w-full max-w-4xl min-w-0 flex-col overflow-hidden rounded-xl bg-background text-foreground shadow-lg outline-none",
            "data-ending-style:opacity-0 data-starting-style:opacity-0",
            "data-ending-style:scale-[0.98] data-starting-style:scale-[0.98]",
            "transition-[scale,opacity,translate] duration-200 ease-in-out",
            bottomStickOnMobile &&
              "max-sm:max-w-none max-sm:origin-bottom max-sm:rounded-none max-sm:border-x-0 max-sm:border-t max-sm:border-b-0 max-sm:opacity-[calc(1-min(var(--nested-dialogs),1))] max-sm:data-ending-style:translate-y-4 max-sm:data-starting-style:translate-y-4",
            className
          )}
          data-slot="dialog-popup"
          {...props}
        >
          {children}

          {showCloseButton && (
            <DialogPrimitive.Close
              aria-label="Close"
              className="absolute inset-e-2 top-2 z-10"
              render={<Button size="icon-sm" variant="ghost" />}
              {...closeProps}
            >
              <XIcon aria-hidden="true" />
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Popup>
      </DialogViewport>
    </DialogPortal>
  )
}

export function DialogHeader({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">): React.ReactElement {
  const defaultProps = {
    className: cn(
      "relative flex flex-col gap-2 border-b bg-tertiary px-4 py-3 in-[[data-slot=dialog-popup]:has([data-slot=dialog-panel])]:pb-3",
      className
    ),
    "data-slot": "dialog-header",
  }

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  })
}

export function DialogFooter({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"div"> & {
  variant?: "default" | "bare"
}): React.ReactElement {
  const defaultProps = {
    className: cn(
      "flex shrink-0 flex-wrap items-center justify-end gap-2 border-t p-4",
      variant === "default" && "border-t border-border-subtler",
      variant === "bare" && "pt-4 pb-6 in-[[data-slot=dialog-panel]]:pt-3",
      className
    ),
    "data-slot": "dialog-footer",
  }

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  })
}

export function DialogTitle({
  className,
  ...props
}: DialogPrimitive.Title.Props): React.ReactElement {
  return (
    <DialogPrimitive.Title
      className={cn(
        textVariants({
          variant: "headingMd",
          truncate: true,
        }),
        "font-heading",
        className
      )}
      data-slot="dialog-title"
      {...props}
    />
  )
}

export function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props): React.ReactElement {
  return (
    <DialogPrimitive.Description
      className={cn(textVariants({ variant: "headingSm" }), className)}
      data-slot="dialog-description"
      {...props}
    />
  )
}

export function DialogPanel({
  className,
  scrollFade = true,
  render,
  ...props
}: useRender.ComponentProps<"div"> & {
  scrollFade?: boolean
}): React.ReactElement {
  const defaultProps = {
    className: cn(
      "p-4 in-[[data-slot=dialog-popup]:has([data-slot=dialog-header])]:pt-4 in-[[data-slot=dialog-popup]:not(:has([data-slot=dialog-footer]))]:pb-4 in-[[data-slot=dialog-popup]:not(:has([data-slot=dialog-footer].border-t))]:pb-4 in-[[data-slot=dialog-popup]:not(:has([data-slot=dialog-header]))]:pt-0",
      className
    ),
    "data-slot": "dialog-panel",
  }

  return (
    <ScrollArea overscrollContain scrollFade={scrollFade}>
      {useRender({
        defaultTagName: "div",
        props: mergeProps<"div">(defaultProps, props),
        render,
      })}
    </ScrollArea>
  )
}

export {
  DialogPrimitive,
  DialogBackdrop as DialogOverlay,
  DialogPopup as DialogContent,
}
