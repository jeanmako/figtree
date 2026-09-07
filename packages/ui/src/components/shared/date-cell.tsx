"use client"

import { format, formatDistanceToNow } from "date-fns"
import { TableCellChild } from "./table-cell-child"

type DisplayFormat = "relative" | "absolute" | "both"

interface DateCellProps {
  date: Date | string | null | undefined
  displayFormat?: DisplayFormat
  absoluteFormat?: string
  fallback?: string
  className?: string
  leftAddon?: React.ReactNode
  rightAddon?: React.ReactNode
}

export function DateCell({
  date,
  displayFormat = "relative",
  absoluteFormat = "MMM d, yyyy",
  fallback = "—",
  className,
  leftAddon,
  rightAddon,
}: DateCellProps) {
  if (!date) {
    return <TableCellChild className={className}>{fallback}</TableCellChild>
  }

  const dateObj = typeof date === "string" ? new Date(date) : date
  const relativeTime = formatDistanceToNow(dateObj, { addSuffix: true })
  const absoluteTime = format(dateObj, absoluteFormat)
  const fullDateTime = format(dateObj, "MMM d, yyyy 'at' h:mm a")

  let displayText: string
  let tooltipText: string

  switch (displayFormat) {
    case "relative":
      displayText = relativeTime
      tooltipText = fullDateTime
      break
    case "absolute":
      displayText = absoluteTime
      tooltipText = fullDateTime
      break
    case "both":
      displayText = `${absoluteTime} (${relativeTime})`
      tooltipText = fullDateTime
      break
  }

  return (
    <TableCellChild
      className={className}
      leftAddon={leftAddon}
      rightAddon={rightAddon}
      title={tooltipText}
    >
      {displayText}
    </TableCellChild>
  )
}
