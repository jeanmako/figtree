import { Icons } from "@figtree/ui/components/icons"
import { Button } from "@figtree/ui/components/button"
import { Link } from "@figtree/ui/components/link"
import { Text } from "@figtree/ui/components/text"
import { cn } from "@figtree/ui/lib/utils"
import type * as React from "react"

function Clickable({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="intermediate-nav"
      className={cn(
        "relative flex w-full flex-col overflow-hidden rounded-md border",
        className
      )}
      {...props}
    />
  )
}

function ClickableItem({
  title,
  description,
  href,
  external,
  className,
  leftAddon,
  rightAddon,
  ...props
}: React.ComponentProps<typeof Button> & {
  title: string
  description?: string
  href?: string
  external?: boolean
  /** Rendered before the title and description. */
  leftAddon?: React.ReactNode
  /** Rendered at the far end. Defaults to a chevron; pass `null` to hide it. */
  rightAddon?: React.ReactNode
}) {
  return (
    <Button
      data-slot="intermediate-nav-item"
      variant="ghost"
      render={
        href != null ? <Link href={href} external={external} /> : undefined
      }
      nativeButton={href == null}
      className={cn(
        "h-auto w-full justify-between gap-2 rounded-none px-3 py-3 text-left whitespace-normal focus-visible:ring-offset-0 focus-visible:ring-inset [&_svg:not([class*='size-'])]:size-5 [:hover,[data-pressed]]:bg-tertiary!",
        "after:content-[' '] after:absolute after:inset-x-3 after:bottom-0 after:z-1 after:border-b after:border-border last:after:border-b-0",
        className
      )}
      {...props}
    >
      <span
        data-slot="intermediate-nav-item-start"
        className="flex min-w-0 flex-1 items-center gap-2"
      >
        {leftAddon != null && (
          <span className="flex shrink-0 items-center">{leftAddon}</span>
        )}
        <span className="flex min-w-0 flex-1 flex-col wrap-break-word">
          <Text
            as="span"
            variant="headingSm"
            tone="special"
            fontWeight="medium"
          >
            {title}
          </Text>
          {description && (
            <Text
              as="span"
              variant="headingSm"
              tone="quiet"
              fontWeight="regular"
            >
              {description}
            </Text>
          )}
        </span>
      </span>
      {rightAddon === undefined ? (
        <Icons.chevronRight aria-hidden className="text-super" />
      ) : (
        rightAddon != null && (
          <span className="flex shrink-0 items-center">{rightAddon}</span>
        )
      )}
    </Button>
  )
}

export { Clickable, ClickableItem }
