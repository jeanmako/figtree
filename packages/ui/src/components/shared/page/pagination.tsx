"use client"

/**
 * Pagination
 * ----------------------------------------------------------------------------
 * Previous / next controls with an optional label between them. Purely
 * presentational: it knows whether it can move and what to call when it does.
 * It has no idea where your data comes from. Pair it with the helpers in
 * `use-pagination.ts` to drive it from TanStack Query or tRPC.
 *
 *      <Pagination
 *        hasPrevious={page > 1}
 *        hasNext={hasMore}
 *        onPrevious={() => setPage(page - 1)}
 *        onNext={() => setPage(page + 1)}
 *        label="1–25 of 340"
 *        nextKeys={["j"]}
 *        previousKeys={["k"]}
 *      />
 *
 * Links
 * ----------------------------------------------------------------------------
 * Pass `nextHref` / `previousHref` to render real links (open in new tab,
 * prefetch). Pass `linkComponent={Link}` from `next/link` for soft navigation.
 * Without hrefs the controls are buttons that call `onNext` / `onPrevious`.
 *
 * Keyboard shortcuts
 * ----------------------------------------------------------------------------
 * `nextKeys` / `previousKeys` take `KeyboardEvent.key` values ("j", "]",
 * "ArrowRight"). They are ignored while typing in an input, textarea, select or
 * contenteditable, with Cmd/Ctrl/Alt held, and on key repeat. Shortcuts are
 * bound per instance, so if you render two paginations on one screen (header
 * and table footer) only give keys to one of them, or both will fire.
 *
 * Accessibility
 * ----------------------------------------------------------------------------
 *  - A `<nav>` landmark with a label. Pass `labels` to localise.
 *  - Unavailable controls use `aria-disabled` rather than `disabled`, so
 *    keyboard focus isn't dropped when you page onto the last or first page.
 *  - The label is an `aria-live="polite"` region, so range changes are
 *    announced.
 *  - `loading` sets `aria-busy` on the nav and dims the label.
 */

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Icons } from "@figtree/ui/components/icons"
import { Button, buttonVariants } from "@figtree/ui/components/button"

import { cn } from "@figtree/ui/lib/utils"

const paginationVariants = cva("", {
  variants: {
    variant: {
      page: "inline-flex",
    },
  },
  defaultVariants: {
    variant: "page",
  },
})

interface PaginationLabels {
  /** Accessible name of the `<nav>` landmark. */
  navigation: string
  /** Accessible name of the previous control. */
  previous: string
  /** Accessible name of the next control. */
  next: string
}

const DEFAULT_LABELS: PaginationLabels = {
  navigation: "Pagination",
  previous: "Previous page",
  next: "Next page",
}

interface PaginationProps
  extends
    Omit<React.ComponentProps<"nav">, "children" | "ref">,
    VariantProps<typeof paginationVariants> {
  /** Whether there is a next page. */
  hasNext?: boolean
  /** Whether there is a previous page. */
  hasPrevious?: boolean
  /** Called when the next control is activated. */
  onNext?: () => void
  /** Called when the previous control is activated. */
  onPrevious?: () => void
  /** URL of the next page. Renders a link instead of a button. */
  nextHref?: string
  /** URL of the previous page. Renders a link instead of a button. */
  previousHref?: string
  /**
   * Component used for links, for example `next/link`. Defaults to `"a"`.
   * Must accept `href`, `className` and `onClick`.
   */
  linkComponent?: React.ElementType
  /** `KeyboardEvent.key` values that trigger next. */
  nextKeys?: string[]
  /** `KeyboardEvent.key` values that trigger previous. */
  previousKeys?: string[]
  /** Hover hint for the next control, shown while it is available. */
  nextTooltip?: string
  /** Hover hint for the previous control, shown while it is available. */
  previousTooltip?: string
  /** Text between the controls, for example "1–25 of 340". */
  label?: React.ReactNode
  /** Accessible labels. Override to localise. */
  labels?: Partial<PaginationLabels>
  /** A request is in flight. Sets `aria-busy` and dims the label. */
  loading?: boolean
}

function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return (
    target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
  )
}

interface ShortcutOptions {
  nextKeys?: string[]
  previousKeys?: string[]
  hasNext: boolean
  hasPrevious: boolean
}

/**
 * Binds the shortcuts once and clicks the control inside this instance's own
 * `<nav>`. Clicking the real element means buttons and links behave the same,
 * with no id lookups that would collide between instances.
 */
function usePaginationShortcuts(
  navRef: React.RefObject<HTMLElement | null>,
  options: ShortcutOptions
) {
  const latest = React.useRef(options)
  React.useEffect(() => {
    latest.current = options
  })

  const enabled = Boolean(
    options.nextKeys?.length || options.previousKeys?.length
  )

  React.useEffect(() => {
    if (!enabled) return

    function onKeyDown(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        isEditableTarget(event.target)
      ) {
        return
      }

      const { nextKeys, previousKeys, hasNext, hasPrevious } = latest.current
      const direction =
        hasNext && nextKeys?.includes(event.key)
          ? "next"
          : hasPrevious && previousKeys?.includes(event.key)
            ? "previous"
            : null
      if (!direction) return

      navRef.current
        ?.querySelector<HTMLElement>(`[data-pagination-${direction}]`)
        ?.click()
    }

    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [enabled, navRef])
}

type PaginationButtonProps = React.ComponentProps<"button"> & {
  href?: string
  linkComponent?: React.ElementType
  /** Unavailable. Stays focusable and announced, but does nothing. */
  unavailable?: boolean
}

function PaginationButton({
  href,
  linkComponent: Link = "a",
  unavailable = false,
  onClick,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  type: _type,
  ...props
}: PaginationButtonProps) {
  const common = {
    ...props,
    "aria-disabled": unavailable || undefined,
    onClick(event: React.MouseEvent<HTMLElement>) {
      if (unavailable) {
        event.preventDefault()
        return
      }
      onClick?.(event as React.MouseEvent<HTMLButtonElement>)
    },
  }

  // A link only while it can be followed. An unavailable control falls back to
  // a button so it never exposes an href.
  if (href && !unavailable) {
    return (
      <Link
        className={cn(buttonVariants({ size: "icon", variant: "outline" }))}
        href={href}
        {...common}
      />
    )
  }
  return <Button variant="outline" size="icon" type="button" {...common} />
}

function Pagination({
  hasNext = false,
  hasPrevious = false,
  onNext,
  onPrevious,
  nextHref,
  previousHref,
  linkComponent,
  nextKeys,
  previousKeys,
  nextTooltip,
  previousTooltip,
  label,
  labels,
  loading = false,
  variant = "page",
  className,
  ...props
}: PaginationProps) {
  const navRef = React.useRef<HTMLElement>(null)
  const text = { ...DEFAULT_LABELS, ...labels }

  usePaginationShortcuts(navRef, {
    nextKeys,
    previousKeys,
    hasNext,
    hasPrevious,
  })

  return (
    <nav
      ref={navRef}
      data-slot="pagination"
      data-variant={variant}
      aria-label={text.navigation}
      aria-busy={loading || undefined}
      className={cn(paginationVariants({ variant }), className)}
      {...props}
    >
      <div className="inline-flex items-stretch gap-x-1">
        <PaginationButton
          data-pagination-previous=""
          aria-label={text.previous}
          title={hasPrevious ? previousTooltip : undefined}
          href={previousHref}
          linkComponent={linkComponent}
          unavailable={!hasPrevious}
          onClick={onPrevious}
        >
          <Icons.chevronUp aria-hidden />
        </PaginationButton>

        {label ? (
          <div
            data-slot="pagination-label"
            aria-live="polite"
            className={cn(
              "flex items-center border-y border-border bg-background px-3 text-sm tabular-nums transition-opacity",
              !(hasNext && hasPrevious) && "text-muted-foreground",
              loading && "opacity-60"
            )}
          >
            {label}
          </div>
        ) : null}

        <PaginationButton
          data-pagination-next=""
          aria-label={text.next}
          title={hasNext ? nextTooltip : undefined}
          href={nextHref}
          linkComponent={linkComponent}
          unavailable={!hasNext}
          onClick={onNext}
        >
          <Icons.chevronDown aria-hidden />
        </PaginationButton>
      </div>
    </nav>
  )
}

export { Pagination, paginationVariants }
export type { PaginationProps, PaginationLabels }
