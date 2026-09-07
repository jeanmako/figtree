"use client"

import React from "react"
import { cn } from "@figtree/ui/lib/utils"
import { Badge, badgeVariants } from "@figtree/ui/components/badge"
import { VariantProps } from "class-variance-authority"

type TableCellChildState = {
  variant?: "profile" | "button" | "badge" | "default"
}

type HTMLProps<T extends React.ElementType = "span"> =
  React.ComponentPropsWithoutRef<T>

type RenderProp<T extends React.ElementType = "span"> = (
  props: HTMLProps<T> & { className?: string },
  state: TableCellChildState
) => React.ReactElement

export type BadgeVariant = VariantProps<typeof badgeVariants>["variant"]

export type Props<T extends React.ElementType = "span"> = Omit<
  React.ComponentPropsWithoutRef<T>,
  "as"
> & {
  variant?: "button" | "badge" | "default"
  badgeVariant?: BadgeVariant
  className?: string
  children?: React.ReactNode
  leftAddon?: React.ReactNode
  rightAddon?: React.ReactNode
  render?: RenderProp<T>
  as?: T
}

export function TableCellChild<T extends React.ElementType = "span">({
  variant = "default",
  badgeVariant = "default",
  className,
  children,
  render,
  as: As,
  leftAddon,
  rightAddon,
  ...props
}: Props<T>) {
  const state: TableCellChildState = { variant }

  const content = (
    <span className="flex w-full min-w-0 items-center gap-1">
      {leftAddon && <span className="shrink-0">{leftAddon}</span>}
      <span className="min-w-0 truncate text-tiny leading-4 font-medium">
        {children}
      </span>
      {rightAddon && <span className="ml-auto shrink-0">{rightAddon}</span>}
    </span>
  )

  const getHtmlProps = () => {
    switch (variant) {
      case "button":
        return {
          type: "button" as const,
          className: cn("hover:bg-muted w-full transition-colors", className),
          children: content,
        }

      case "badge":
        return {
          className: cn("rounded-md px-1.5", className),
          children: content,
        }

      default:
        return {
          className: cn(
            "w-full text-left text-tiny leading-4 font-medium",
            className
          ),
          children: content,
        }
    }
  }

  const htmlProps = getHtmlProps()

  /**
   * ✅ If render prop is provided, pass only HTML-compatible props
   */
  if (render) {
    return render(
      {
        ...props,
        ...htmlProps,
      } as HTMLProps<T>,
      state
    )
  }

  if (variant === "button") {
    return (
      <button type="button" className={htmlProps.className} {...props}>
        {content}
      </button>
    )
  }

  if (variant === "badge") {
    return (
      <Badge
        variant={badgeVariant}
        size="sm"
        className={htmlProps.className}
        {...props}
      >
        {content}
      </Badge>
    )
  }

  // Default or polymorphic
  const Component = As || "span"
  return (
    <Component className={htmlProps.className} {...props}>
      {content}
    </Component>
  )
}
