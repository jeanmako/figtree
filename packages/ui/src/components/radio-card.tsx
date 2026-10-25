"use client"

import type { Radio as RadioPrimitive } from "@base-ui/react/radio"
import * as React from "react"

import { RadioGroup, RadioGroupItem } from "@figtree/ui/components/radio-group"
import { Text } from "@figtree/ui/components/text"
import { cn } from "@figtree/ui/lib/utils"

interface RadioCardProps extends Omit<
  RadioPrimitive.Root.Props,
  "children" | "render" | "className"
> {
  /** The card title. */
  title: string
  /** Secondary line under the title. */
  description?: string
  /** Icon shown before the title. */
  icon?: React.ElementType
  /** Applied to the card. Everything else goes to the radio. */
  className?: string
}

function RadioCard({
  title,
  description,
  icon: Icon,
  className,
  ...radioProps
}: RadioCardProps) {
  return (
    <label
      data-slot="radio-card"
      className={cn(
        "group/card relative flex cursor-pointer items-center gap-3 rounded-[12px] bg-platinum px-4 py-3 text-left transition-colors duration-300 hover:bg-tertiary",
        "has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-1 has-focus-visible:ring-offset-background",
        "has-data-checked:bg-super has-data-checked:text-primary-foreground has-data-checked:hover:bg-super",
        "has-data-disabled:cursor-not-allowed has-data-disabled:opacity-64",
        className
      )}
    >
      {Icon ? <Icon aria-hidden className="size-7 shrink-0" /> : null}

      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <Text
          as="h4"
          variant="headingSm"
          fontWeight="medium"
          className="group-has-data-checked/card:text-foreground-inverse"
        >
          {title}
        </Text>

        {description ? (
          <Text
            as="span"
            tone="quiet"
            variant="bodySm"
            fontWeight="medium"
            className="group-has-data-checked/card:text-primary-foreground/70"
          >
            {description}
          </Text>
        ) : null}
      </span>

      <RadioGroupItem className={cn("shrink-0")} {...radioProps} />
    </label>
  )
}

/** A RadioGroup laid out as a grid of cards. */
function RadioCardGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroup>) {
  return (
    <RadioGroup
      className={cn(
        "grid w-full grid-cols-1 items-stretch gap-2 sm:grid-cols-2",
        className
      )}
      {...props}
    />
  )
}

export { RadioCard, RadioCardGroup }
export type { RadioCardProps }
