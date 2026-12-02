import { cva, type VariantProps } from "class-variance-authority"
import type * as React from "react"

import { cn } from "@figtree/ui/lib/utils"
import { textVariants } from "@figtree/ui/components/text"

const alertVariants = cva(
  "text-card-foreground relative grid w-full items-start gap-x-2 gap-y-0.5 rounded-lg px-3.5 py-3 text-sm has-data-[slot=alert-action]:grid-cols-[1fr_auto] has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-2 has-[>svg]:has-data-[slot=alert-action]:grid-cols-[calc(var(--spacing)*4)_1fr_auto] [&>svg]:h-lh [&>svg]:w-4.5",
  {
    defaultVariants: {
      variant: "default",
    },
    variants: {
      variant: {
        default: "bg-transparent dark:bg-input/32 [&>svg]:text-quiet",
        error: "bg-destructive-chill text-critical [&>svg]:text-critical",
        info: "bg-info text-info-foreground [&>svg]:text-info-foreground",
        success: "border-success/32 bg-success/4 [&>svg]:text-success",
        warning: "border-warning/32 bg-warning/4 [&>svg]:text-warning",
      },
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      className={cn(alertVariants({ variant }), className)}
      data-slot="alert"
      role="alert"
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        textVariants({
          variant: "headingSm",
          fontWeight: "medium",
          tone: "inherit",
        }),
        "[svg~&]:col-start-2",
        className
      )}
      data-slot="alert-title"
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        textVariants({
          variant: "headingSm",
          fontWeight: "normal",
          tone: "inherit",
        }),
        "[svg~&]:col-start-2",
        className
      )}
      data-slot="alert-description"
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex gap-1 max-sm:col-start-2 max-sm:mt-2 sm:row-start-1 sm:row-end-3 sm:self-center sm:[[data-slot=alert-description]~&]:col-start-2 sm:[[data-slot=alert-title]~&]:col-start-2 sm:[svg~&]:col-start-2 sm:[svg~[data-slot=alert-description]~&]:col-start-3 sm:[svg~[data-slot=alert-title]~&]:col-start-3",
        className
      )}
      data-slot="alert-action"
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
