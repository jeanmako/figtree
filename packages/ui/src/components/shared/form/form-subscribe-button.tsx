import React from "react"
import { useFormContext } from "@figtree/ui/hooks/form-hook"
import { Button, buttonVariants } from "@figtree/ui/components/button"
import { Spinner } from "@figtree/ui/components/spinner"
import { VariantProps } from "class-variance-authority"
import { cn } from "@figtree/ui/lib/utils"

export function SubscribeButton({
  label,
  disabled = false,
  size,
  variant,
  className,
  addOn,
  inverse,
}: {
  label: string
  disabled?: boolean
  size?: VariantProps<typeof buttonVariants>["size"]
  variant?: VariantProps<typeof buttonVariants>["variant"]
  className?: string
  addOn?: React.ReactElement
  inverse?: boolean
}) {
  const form = useFormContext()
  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <Button
          size={size}
          variant={variant}
          className={cn(inverse && "flex-row-reverse", className)}
          type="submit"
          disabled={isSubmitting || disabled}
        >
          {isSubmitting ? <Spinner /> : addOn && addOn}
          {label}
        </Button>
      )}
    </form.Subscribe>
  )
}
