"use client"

import { useEffect, useRef } from "react"
import { CircleAlertIcon } from "lucide-react"
import { Button } from "@figtree/ui/components/button"

import { useSaveBarActions, useSaveBarState } from "../hooks/save-bar-context"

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
        className="pointer-events-none fixed inset-x-0 top-3 z-50 flex -translate-y-2 justify-center opacity-0 transition duration-150 ease-out data-open:translate-y-0 data-open:opacity-100"
      >
        <div
          ref={pillRef}
          role="region"
          aria-label="Unsaved changes"
          className="bg-card pointer-events-auto flex items-center gap-3 rounded-lg border py-1.5 pr-1.5 pl-3 text-sm shadow-md"
        >
          <CircleAlertIcon
            className="text-muted-foreground size-4"
            aria-hidden
          />
          <span>Unsaved changes</span>
          <div className="flex gap-1.5">
            <Button
              size="sm"
              variant="outline"
              disabled={saving}
              onClick={() => handlers.current.onDiscard()}
            >
              Discard
            </Button>
            <Button
              size="sm"
              className="min-w-18"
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
