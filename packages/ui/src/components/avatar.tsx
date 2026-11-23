"use client"

import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@figtree/ui/lib/utils"

function Avatar({ className, ...props }: AvatarPrimitive.Root.Props) {
  return (
    <AvatarPrimitive.Root
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-background align-middle text-xs font-medium select-none",
        className
      )}
      data-slot="avatar"
      {...props}
    />
  )
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      className={cn("size-full object-cover", className)}
      data-slot="avatar-image"
      {...props}
    />
  )
}

const AVATAR_COLOR_CLASSES = [
  "bg-fuchsia-600 text-fuchsia-50",
  "bg-green-300 text-green-900",
  "bg-teal-300 text-teal-950",
  "bg-sky-400 text-sky-950",
  "bg-pink-500 text-pink-50",
  "bg-lime-400 text-lime-950",
  "bg-violet-500 text-violet-50",
] as const

function hashString(str: string) {
  let hash = 0
  for (const char of str) {
    hash = (Math.imul(hash, 31) + (char.codePointAt(0) ?? 0)) >>> 0
  }
  return hash
}

function getColorClass(seed?: string) {
  return seed
    ? AVATAR_COLOR_CLASSES[hashString(seed) % AVATAR_COLOR_CLASSES.length]
    : AVATAR_COLOR_CLASSES[0]
}

function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const first = Array.from(words[0] ?? "")[0] ?? ""
  const last = words.length > 1 ? (Array.from(words.at(-1)!)[0] ?? "") : ""
  return (first + last).toUpperCase()
}

interface AvatarFallbackProps extends AvatarPrimitive.Fallback.Props {
  /** Used for the accessible label, derived initials, and color selection. */
  name?: string
  /** Overrides initials derived from `name`. */
  initials?: string
  /** Renders the generic person icon on a neutral background. */
  customer?: boolean
}

function AvatarFallback({
  className,
  name,
  initials,
  customer,
  children,
  ...props
}: AvatarFallbackProps) {
  const resolvedInitials = initials ?? (name ? getInitials(name) : undefined)
  const showIcon = customer || !resolvedInitials

  const colorClass = customer
    ? "bg-neutral-400 text-neutral-50"
    : getColorClass(name || initials)

  return (
    <AvatarPrimitive.Fallback
      aria-label={name ?? initials}
      className={cn(
        "flex size-full items-center justify-center",
        colorClass,
        className
      )}
      data-slot="avatar-fallback"
      role={name || initials ? "img" : undefined}
      {...props}
    >
      {children ?? (
        <svg aria-hidden className="size-full" viewBox="0 0 40 40">
          {showIcon ? (
            <g
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
            >
              <path d="M25.5 13.5C25.5 16.5376 23.0376 19 20 19C16.9624 19 14.5 16.5376 14.5 13.5C14.5 10.4624 16.9624 8 20 8C23.0376 8 25.5 10.4624 25.5 13.5Z" />
              <path d="M10.3433 29.682L9.47 31.254C9.03481 32.0373 9.60125 33 10.4974 33H29.5026C30.3988 33 30.9652 32.0373 30.53 31.254L29.6567 29.682C27.7084 26.175 24.0119 24 20 24C15.9882 24 12.2916 26.175 10.3433 29.682Z" />
            </g>
          ) : (
            <text
              dominantBaseline="central"
              fill="currentColor"
              fontSize={resolvedInitials.length > 2 ? 12 : 16}
              textAnchor="middle"
              x="50%"
              y="50%"
            >
              {resolvedInitials}
            </text>
          )}
        </svg>
      )}
    </AvatarPrimitive.Fallback>
  )
}

export { Avatar, AvatarImage, AvatarFallback }
