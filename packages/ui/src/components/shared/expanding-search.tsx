"use client"

import * as React from "react"
import { motion } from "motion/react"
import { Search, X } from "lucide-react"
import { Button, buttonVariants } from "@figtree/ui/components/button"
import { cn } from "@figtree/ui/lib/utils"
import { Input } from "@figtree/ui/components/input"

export interface ExpandingSearchProps {
  className?: string
  width?: number
  placeholder?: string
  value?: string
  onValueChange?: (value: string) => void
  onOpenChange?: (open: boolean) => void
}

const COLLAPSED_WIDTH = 28

const spring = {
  type: "spring" as const,
  stiffness: 520,
  damping: 36,
  mass: 0.7,
}

export function ExpandingSearch({
  className,
  width = 100,
  placeholder = "Search...",
  value,
  onValueChange,
  onOpenChange,
}: ExpandingSearchProps) {
  const [open, setOpen] = React.useState(false)
  const [internalValue, setInternalValue] = React.useState("")

  const inputRef = React.useRef<HTMLInputElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)

  const currentValue = value ?? internalValue

  const setValue = React.useCallback(
    (next: string) => {
      if (value === undefined) {
        setInternalValue(next)
      }
      onValueChange?.(next)
    },
    [value, onValueChange]
  )

  const setOpenState = React.useCallback(
    (next: boolean) => {
      setOpen(next)
      onOpenChange?.(next)
    },
    [onOpenChange]
  )

  React.useEffect(() => {
    if (open) {
      inputRef.current?.focus()
    }
  }, [open])

  const close = React.useCallback(() => {
    setOpenState(false)
    triggerRef.current?.focus()
  }, [setOpenState])

  return (
    <motion.div
      data-slot="expanding-search"
      data-state={open ? "open" : "closed"}
      animate={{
        width: open ? `${width}%` : COLLAPSED_WIDTH,
      }}
      transition={spring}
      className={cn(
        "relative flex h-7 items-center overflow-hidden rounded-md bg-background data-[state=closed]:shadow-square data-[state=closed]:hover:bg-platinum data-[state=open]:ring data-[state=open]:ring-border data-[state=closed]:[data-pressed]:bg-platinum",
        className
      )}
    >
      <Button
        size="icon-sm"
        variant="ghost"
        ref={triggerRef}
        type="button"
        aria-label="Search"
        aria-expanded={open}
        onClick={() => {
          if (!open) {
            setOpenState(true)
          } else {
            inputRef.current?.focus()
          }
        }}
        className="[:hover,[data-pressed]]:bg-transparent"
      >
        <Search className="size-3.75 text-quiet" />
      </Button>

      <motion.div
        layout
        className="flex min-w-0 flex-1 items-center overflow-hidden"
        animate={{
          opacity: open ? 1 : 0,
          x: open ? 0 : -6,
        }}
        transition={{
          opacity: {
            duration: 0.15,
            delay: open ? 0.08 : 0,
          },
          x: {
            duration: 0.15,
            delay: open ? 0.08 : 0,
          },
        }}
        style={{
          pointerEvents: open ? "auto" : "none",
        }}
      >
        <Input
          ref={inputRef}
          value={currentValue}
          placeholder={placeholder}
          onChange={(e) => setValue(e.target.value)}
          onBlur={() => {
            if (!currentValue) {
              close()
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setValue("")
              close()
            }
          }}
          size="sm"
          className="-ms-1 h-full min-w-0 flex-1 bg-transparent px-0 text-tiny shadow-none ring-0 has-focus-visible:ring-0 **:data-[slot=input]:px-1"
        />

        <motion.button
          layout
          type="button"
          aria-label="Clear search"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            setValue("")
            inputRef.current?.focus()
          }}
          animate={{
            opacity: currentValue ? 1 : 0,
            scale: currentValue ? 1 : 0.8,
          }}
          transition={{
            duration: 0.15,
          }}
          style={{
            pointerEvents: currentValue ? "auto" : "none",
          }}
          className={cn(
            buttonVariants({
              variant: "ghost",
              size: "icon-xs",
            }),
            "mr-0.75 size-5.5"
          )}
        >
          <X className="size-3.5" />
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
