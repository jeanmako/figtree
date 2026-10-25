"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@figtree/ui/lib/utils"

const toggleVariants = cva(
  "group relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border text-tiny font-medium tracking-snug whitespace-nowrap transition-all duration-300 outline-none select-none hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-64 data-pressed:bg-accent data-pressed:text-accent-foreground data-pressed:transition-none dark:hover:bg-accent dark:data-pressed:bg-input/80 pointer-coarse:after:absolute pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 [&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4",
  {
    defaultVariants: {
      size: "default",
      variant: "default",
    },
    variants: {
      size: {
        default: "h-8 min-w-8 px-3",
        lg: "h-12 min-w-10 rounded-[12px] px-4 text-sm font-semimedium",
        sm: "h-7 min-w-7 px-2",
        xs: "h-6 min-w-6 px-2 text-xs",
      },
      variant: {
        default: "border-transparent",
        secondary:
          "data-pressed:ring-none border-0 bg-platinum text-quiet hover:bg-tertiary data-pressed:bg-super data-pressed:text-primary-foreground",
        outline:
          "border-border bg-background bg-clip-padding text-quiet shadow-xs hover:bg-platinum [:active,[data-pressed]]:bg-subtlest [:disabled,:active,[data-pressed]]:shadow-none",
        special: "",
      },
    },
  }
)

function Toggle({
  className,
  variant,
  size,
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      className={cn(toggleVariants({ className, size, variant }))}
      data-slot="toggle"
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
