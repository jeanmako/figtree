"use client"

import { cn } from "@figtree/ui/lib/utils"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@figtree/ui/components/toggle-group"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { VariantProps } from "class-variance-authority"
import { toggleVariants } from "@figtree/ui/components/toggle"

export type Option = {
  title: string
  value: string
}

type Props = Omit<ToggleGroupPrimitive.Props, "value" | "onChange"> &
  VariantProps<typeof toggleVariants> & {
    options: Option[]
    value?: string | null
    onChange: (value: string | null) => void
    allowDeselect?: boolean
  }

export function ToggleGroupSelector({
  options,
  value,
  onChange,
  className,
  size = "default",
  variant = "default",
  allowDeselect = false,
}: Props) {
  return (
    <ToggleGroup
      value={value ? [value] : []}
      onValueChange={(next) => {
        if (!next || next.length === 0) {
          if (allowDeselect) onChange(null)
          return
        }
        onChange(next[0]!)
      }}
      className={cn("w-full flex-wrap gap-1.25", className)}
      size={size}
      variant={variant}
    >
      {options.map((option) => (
        <ToggleGroupItem
          className="tracking-snug"
          key={option.value}
          value={option.value}
        >
          {option.title}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

type MultipleProps = Omit<ToggleGroupPrimitive.Props, "onValueChange"> &
  VariantProps<typeof toggleVariants> & {
    options: Option[]
    value?: string[]
    onValueChange: (value: string[]) => void
    max?: number
  }

export function MultiToggleGroupSelector({
  options,
  value = [],
  onValueChange,
  className,
  size = "default",
  variant = "default",
  max,
}: MultipleProps) {
  return (
    <ToggleGroup
      multiple
      value={value}
      onValueChange={(next) => {
        if (max && next.length > max) {
          return
        }

        onValueChange(next)
      }}
      className={cn("flex-wrap gap-1.25", className)}
      size={size}
      variant={variant}
    >
      {options.map((option) => (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          className="tracking-snug"
        >
          {option.title}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
