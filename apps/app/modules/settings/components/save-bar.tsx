"use client"

import { useEffect, useRef } from "react"
import { CircleAlertIcon } from "lucide-react"
import { Button } from "@figtree/ui/components/button"

import { useSaveBarActions, useSaveBarState } from "../hooks/save-bar-context"
import { Text } from "@figtree/ui/components/text"
import { Icons } from "@figtree/ui/components/icons"

const SHAKE = [0, -6, 6, -4, 4, 0].map((x) => ({
  transform: `translateX(${x}px)`,
}))

export function SaveBar() {
  const { dirty, saving, shakeSignal } = useSaveBarState()
  const { handlers } = useSaveBarActions()
  const pillRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (shakeSignal === 0) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    pillRef.current?.animate(SHAKE, { duration: 350, easing: "ease-in-out" })
  }, [shakeSignal])

  return (
    <>
      <div aria-live="polite" className="sr-only">
        {dirty ? "Unsaved changes" : ""}
      </div>
      <div
        data-open={dirty ? "" : undefined}
        inert={!dirty}
        className="pointer-events-none fixed inset-x-0 top-4 z-50 flex -translate-y-2 justify-center opacity-0 transition duration-200 ease-out data-open:translate-y-0 data-open:opacity-100"
      >
        <div
          ref={pillRef}
          role="region"
          aria-label="Unsaved changes"
          className="pointer-events-auto flex min-w-76 items-center justify-between gap-2 rounded-full bg-background-inverse py-1.5 pr-1.5 pl-3 text-sm shadow-lg"
        >
          <span className="inline-flex items-center gap-x-1">
            <Icons.info className="size-5 text-quiet-inverse" aria-hidden />
            <Text
              variant="headingMd"
              tone="quiet-on-dark"
              fontWeight={"medium"}
            >
              Unsaved changes
            </Text>
          </span>
          <div className="flex gap-1.5">
            <Button
              variant="ghost"
              className="bg-subtle text-foreground-inverse [:hover,[data-pressed]]:bg-primary [:hover,[data-pressed]]:text-foreground-inverse"
              disabled={saving}
              onClick={() => handlers.current.onDiscard()}
            >
              Discard
            </Button>
            <Button
              variant="inverse"
              // className="min-w-18"
              disabled={saving}
              onClick={() => handlers.current.onSave()}
            >
              {saving ? "Saving…" : "Save"}
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
