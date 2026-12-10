"use client"

import { useState } from "react"
import { cn } from "@figtree/ui/lib/utils"

type CountryFlagProps = {
  countryCode: string
  emoji?: string
  className?: string
}

function CountryFlagImage({
  countryCode: code,
  emoji,
  className,
}: CountryFlagProps) {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return (
      <span
        role="img"
        aria-label={`${code} flag`}
        className={cn(
          "inline-flex shrink-0 items-center justify-center",
          className
        )}
      >
        {emoji}
      </span>
    )
  }

  return (
    <span
      className={cn(
        "fi fis rounded-full",
        `fi-${code.toLowerCase()}`,
        className
      )}
      role="img"
      aria-label={`${code.toUpperCase()} flag`}
      draggable={false}
      onError={() => setHasError(true)}
    />
  )
}

export function CountryFlag(props: CountryFlagProps) {
  return <CountryFlagImage key={props.countryCode} {...props} />
}
