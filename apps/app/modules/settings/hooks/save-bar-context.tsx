"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react"

type SaveBarState = { dirty: boolean; saving: boolean }
type SaveBarHandlers = { onSave: () => void; onDiscard: () => void }

type Actions = {
  setState: (state: SaveBarState) => void
  handlers: RefObject<SaveBarHandlers>
  /** true = navigation may proceed; false = blocked, bar shakes */
  guard: () => boolean
}

const ActionsContext = createContext<Actions | null>(null)
const StateContext = createContext<SaveBarState & { shakeSignal: number }>({
  dirty: false,
  saving: false,
  shakeSignal: 0,
})

export function SaveBarProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SaveBarState>({
    dirty: false,
    saving: false,
  })
  const [shakeSignal, setShakeSignal] = useState(0)
  const dirtyRef = useRef(false)
  const handlers = useRef<SaveBarHandlers>({
    onSave: () => {},
    onDiscard: () => {},
  })

  useEffect(() => {
    dirtyRef.current = state.dirty
  }, [state.dirty])

  const guard = useCallback(() => {
    if (!dirtyRef.current) return true
    setShakeSignal((n) => n + 1)
    return false
  }, [])

  // Tab close / reload. (Back button can't be intercepted in the App Router.)
  useEffect(() => {
    if (!state.dirty) return
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ""
    }
    window.addEventListener("beforeunload", onBeforeUnload)
    return () => window.removeEventListener("beforeunload", onBeforeUnload)
  }, [state.dirty])

  const actions = useMemo(() => ({ setState, handlers, guard }), [guard])
  const value = useMemo(() => ({ ...state, shakeSignal }), [state, shakeSignal])

  return (
    <ActionsContext.Provider value={actions}>
      <StateContext.Provider value={value}>{children}</StateContext.Provider>
    </ActionsContext.Provider>
  )
}

export function useSaveBarState() {
  return useContext(StateContext)
}

export function useSaveBarActions() {
  const ctx = useContext(ActionsContext)
  if (!ctx)
    throw new Error("useSaveBarActions must be used inside <SaveBarProvider>")
  return ctx
}

/** For links and programmatic navigation: `if (!guard()) return` */
export function useNavigationGuard() {
  return useSaveBarActions().guard
}

/** Page side: report state and handlers; the layout's <SaveBar /> renders it. */
export function useSaveBar({
  dirty,
  saving,
  onSave,
  onDiscard,
}: SaveBarState & SaveBarHandlers) {
  const { setState, handlers } = useSaveBarActions()

  useEffect(() => {
    handlers.current = { onSave, onDiscard }
  })

  useEffect(() => {
    setState({ dirty, saving })
  }, [dirty, saving, setState])

  useEffect(() => () => setState({ dirty: false, saving: false }), [setState])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault()
        if (dirty && !saving) handlers.current.onSave()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [dirty, saving, handlers])
}
