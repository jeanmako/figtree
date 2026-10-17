"use client"

import { Field as FieldPrimitive } from "@base-ui/react/field"
import { mergeProps } from "@base-ui/react/merge-props"
import type * as React from "react"

import { cn } from "@figtree/ui/lib/utils"

type TextareaProps = React.ComponentProps<"textarea"> & {
  size?: "sm" | "default" | "lg" | number
  unstyled?: boolean
}

function Textarea({
  className,
  size = "default",
  unstyled = false,
  ...props
}: TextareaProps) {
  return (
    <span
      className={
        cn(
          !unstyled && [
            "relative inline-flex w-full rounded-md bg-quietest bg-clip-padding text-tiny font-medium has-disabled:opacity-64",
            "shadow-input transition-shadow has-[:disabled,:focus-visible]:shadow-none",
            "has-focus-visible:ring-1 has-focus-visible:ring-ring",
            "has-aria-invalid:bg-destructive-chill has-aria-invalid:text-destructive-foreground has-aria-invalid:shadow-input-critical",
            "has-focus-visible:has-aria-invalid:ring-critical",
            "has-aria-invalid:[&_[data-slot=input]::placeholder]:text-destructive-foreground",
          ],
          className
        ) || undefined
      }
      data-size={size}
      data-slot="textarea-control"
    >
      <FieldPrimitive.Control
        render={(defaultProps) => (
          <textarea
            className={cn(
              "field-sizing-content max-h-28 min-h-20 w-full rounded-[inherit] px-2 py-1.5 outline-none placeholder:text-quieter",
              size === "sm" && "max-h-22 min-h-16 px-2.5 py-1",
              size === "lg" && "min-h-18.5 py-2"
            )}
            data-slot="textarea"
            {...mergeProps(defaultProps, props)}
          />
        )}
      />
    </span>
  )
}

export { Textarea, type TextareaProps }
