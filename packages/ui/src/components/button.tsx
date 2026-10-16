import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@figtree/ui/components/tooltip"
import type * as React from "react"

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
        default: "h-7 px-2.5",
        icon: "size-7",
        "icon-lg": "size-7.5",
        "icon-sm": "size-6 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-xl": "size-8 [&_svg:not([class*='size-'])]:size-4.5",
        "icon-xs": "size-5",
        lg: "h-7.5 px-3.5 text-[15px]",
        sm: "h-6 px-2",
        xl: "h-8 px-4 text-base [&_svg:not([class*='size-'])]:size-4.5",
        "2xl":
          "h-11 rounded-md px-4 text-sm font-semibold [&_svg:not([class*='size-'])]:size-5",
        xs: "h-5 px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
      },
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-button hover:bg-primary/90 [&:is(:disabled,:active,[data-pressed])]:shadow-none",
        destructive:
          "bg-destructive text-white shadow-xs shadow-destructive/24 hover:bg-destructive/90 [&:is(:disabled,:active,[data-pressed])]:shadow-none",
        "destructive-outline":
          "border-border bg-transparent text-destructive-foreground shadow-xs dark:bg-input/32 dark:not-in-data-[slot=group]:bg-clip-border [&:is(:disabled,:active,[data-pressed])]:shadow-none [&:is(:hover,[data-pressed])]:border-destructive/32 [&:is(:hover,[data-pressed])]:bg-destructive/4",
        ghost:
          "text-quiet [:hover,[data-pressed]]:bg-accent [:hover,[data-pressed]]:text-accent-foreground",
        link: "border-transparent underline-offset-4 hover:underline",
        outline:
          "after:shadow-btn-overlay border bg-background after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:content-[''] dark:not-in-data-[slot=group]:bg-clip-border [&:is(:disabled,:active,[data-pressed])]:shadow-none [&:is(:hover,[data-pressed])]:bg-subtlest",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 data-pressed:bg-secondary/80",
        inverse:
          "text-input [:hover,:active,[data-pressed]]:bg-subtlest [:hover,:active,[data-pressed]]:text-foreground [:hover,:active,[data-pressed]]:shadow-box",
      },
    },
  }
)

export interface ButtonProps extends useRender.ComponentProps<"button"> {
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
  render,
  tooltip,
  tooltipSide = "top",
  tooltipAlign = "center",
  tooltipDelay,
  ...props
}: ButtonProps) {
  const typeValue: React.ButtonHTMLAttributes<HTMLButtonElement>["type"] =
    render ? undefined : "button"

  const defaultProps = {
    className: cn(buttonVariants({ className, size, variant })),
    "data-slot": "button",
    type: typeValue,
  }

  const buttonElement = useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(defaultProps, props),
    render,
  })

  if (!tooltip) return buttonElement

  return (
    <Tooltip>
      <TooltipTrigger render={buttonElement} delay={tooltipDelay} />
      <TooltipContent side={tooltipSide} align={tooltipAlign}>
        {tooltip}
      </TooltipContent>
    </Tooltip>
  )
}

export { Button, buttonVariants }
