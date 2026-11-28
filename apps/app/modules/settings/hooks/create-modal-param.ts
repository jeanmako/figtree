"use client"

import { useCallback } from "react"
import { parseAsStringLiteral, useQueryState } from "nuqs"

export function createModalParam<const K extends readonly string[]>(
  keys: K,
  param = "edit"
) {
  const parser = parseAsStringLiteral(keys)

  return function useModalParam() {
    const [key, setKey] = useQueryState(param, parser)
    const open = useCallback((k: K[number]) => setKey(k), [setKey])
    const close = useCallback(() => setKey(null), [setKey])
    return { key, open, close }
  }
}

export const SETTINGS_MODALS = [
  "biz_details",
  "contact",
  "address",
  "currency",
  "slug",
  "archive",
] as const

export const useSettingsModal = createModalParam(SETTINGS_MODALS)
