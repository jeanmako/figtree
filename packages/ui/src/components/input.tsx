"use client"

import { Input as InputPrimitive } from "@base-ui/react/input"
import type * as React from "react"

import { cn } from "@figtree/ui/lib/utils"

export type InputProps = Omit<
  InputPrimitive.Props & React.RefAttributes<HTMLInputElement>,
  "size"
> & {
  size?: "sm" | "default" | "lg" | number
  unstyled?: boolean
  nativeInput?: boolean
}

export function Input({
  className,
  size = "default",
  unstyled = false,
  nativeInput = false,
  style,
  ...props
}: InputProps): React.ReactElement {
  const inputClassName = cn(
    "h-7.5 w-full min-w-0 rounded-[inherit] px-2",
    "placeholder:text-quieter",
    "outline-none",
    size === "sm" && "h-7 text-tiny",
    size === "lg" && "h-11 px-2.5 text-sm",
    props.type === "search" &&
      "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none",
    props.type === "file" &&
      "text-quiet file:me-3 file:bg-transparent file:text-sm file:font-normal file:text-foreground"
  )

  return (
    <span
      className={
        cn(
          !unstyled && [
            "relative inline-flex w-full rounded-md bg-quietest text-tiny font-medium has-disabled:opacity-64 data-[size=lg]:rounded-lg dark:not-in-data-[slot=group]:bg-clip-border",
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
      data-slot="input-control"
    >
      {nativeInput ? (
        <input
          className={inputClassName}
          data-slot="input"
          size={typeof size === "number" ? size : undefined}
          style={typeof style === "function" ? undefined : style}
          {...props}
        />
      ) : (
        <InputPrimitive
          className={inputClassName}
          data-slot="input"
          size={typeof size === "number" ? size : undefined}
          style={style}
          {...props}
        />
      )}
    </span>
  )
}

export { InputPrimitive }
