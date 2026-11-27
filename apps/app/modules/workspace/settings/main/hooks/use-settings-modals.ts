"use client"

import { parseAsStringLiteral, useQueryStates } from "nuqs"

export const SETTINGS_KEYS = [
  "profile",
  "biz_details",
  "contact",
  "address",
  "currency",
] as const

export type SettingsModal = (typeof SETTINGS_KEYS)[number]

export function useSettingsModals() {
  const [params, setParams] = useQueryStates({
    key: parseAsStringLiteral(SETTINGS_KEYS),
  })

  const close = () => setParams(null)

  return {
    key: params.key as SettingsModal | null,

    profile: () =>
      setParams({
        key: "profile",
      }),

    details: () =>
      setParams({
        key: "biz_details",
      }),

    currency: () =>
      setParams({
        key: "currency",
      }),

    address: () =>
      setParams({
        key: "address",
      }),
    contact: () =>
      setParams({
        key: "contact",
      }),

    close,
  }
}
