import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import type * as React from "react"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@figtree/ui/components/tooltip"
import { cn } from "@figtree/ui/lib/utils"

const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full bg-clip-padding text-xs font-semimedium tracking-snug whitespace-nowrap transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5",
  {
    defaultVariants: {
      size: "default",
      variant: "default",
    },
    variants: {
      size: {
        default: "h-7 px-3",
        icon: "size-7",
        "icon-lg": "size-7.5",
        "icon-sm": "size-6 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-xl": "size-8 [&_svg:not([class*='size-'])]:size-4.5",
        "icon-xs": "size-5",
        lg: "h-7.5 px-3.5 text-[15px]",
        sm: "h-6 px-2",
        xl: "h-8 px-4 text-base [&_svg:not([class*='size-'])]:size-4.5",
        "2xl":
          "h-11 rounded-lg px-4 text-sm font-semibold [&_svg:not([class*='size-'])]:size-5",
        xs: "h-5 px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
      },
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 [&:is(:disabled,:active,[data-pressed])]:shadow-none",
        inverse:
          "bg-primary-foreground text-primary hover:bg-primary-foreground/90 [&:is(:disabled,:active,[data-pressed])]:shadow-none",
        destructive:
          "bg-destructive text-white shadow-xs shadow-destructive/24 hover:bg-destructive/90 [&:is(:disabled,:active,[data-pressed])]:shadow-none",
        ghost:
          "text-quiet [:hover,[data-pressed]]:bg-accent [:hover,[data-pressed]]:text-accent-foreground",
        link: "text-link underline-offset-4 hover:underline [:hover,[data-pressed]]:text-link-hover",
        outline:
          "border bg-background text-quiet after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:shadow-overlay after:content-[''] dark:not-in-data-[slot=group]:bg-clip-border [&:is(:disabled,:active,[data-pressed])]:shadow-none [&:is(:hover,[data-pressed])]:bg-subtlest [&:is(:hover,[data-pressed])]:text-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 data-pressed:bg-secondary/80",
        critical:
          "text-destructive-foreground [:hover,:active,[data-pressed]]:bg-destructive",
      },
    },
  }
)

export type ButtonProps = Omit<ButtonPrimitive.Props, "className"> & {
  className?: string
  variant?: VariantProps<typeof buttonVariants>["variant"]
  size?: VariantProps<typeof buttonVariants>["size"]
  tooltip?: React.ReactNode
  tooltipSide?: React.ComponentProps<typeof TooltipContent>["side"]
  tooltipAlign?: React.ComponentProps<typeof TooltipContent>["align"]
  tooltipDelay?: number
}

function Button({
  className,
  variant,
  size,
  tooltip,
  tooltipSide = "top",
  tooltipAlign = "center",
  tooltipDelay,
  disabled,
  ...props
}: ButtonProps) {
  const isIconSize = size?.startsWith("icon") ?? false
  const ariaLabel =
    props["aria-label"] ??
    (isIconSize && typeof tooltip === "string" ? tooltip : undefined)

  const button = (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ className, size, variant }))}
      disabled={disabled}
      {...props}
      aria-label={ariaLabel}
    />
  )

  if (!tooltip) return button

  const content = (
    <TooltipContent side={tooltipSide} align={tooltipAlign}>
      {tooltip}
    </TooltipContent>
  )

  if (disabled) {
    return (
      <Tooltip>
        <TooltipTrigger
          delay={tooltipDelay}
          render={<span className="inline-flex" tabIndex={0} />}
        >
          {button}
        </TooltipTrigger>
        {content}
      </Tooltip>
    )
  }

  return (
    <Tooltip>
      <TooltipTrigger delay={tooltipDelay} render={button} />
      {content}
    </Tooltip>
  )
}

export { Button, buttonVariants }
