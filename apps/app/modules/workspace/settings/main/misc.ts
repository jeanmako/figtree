import { AddressTypeInput } from "@figtree/modules/workspace/types"

export function formatAddress(a: AddressTypeInput | null | undefined) {
  if (!a) return ""
  const country = a.countryCode
    ? (new Intl.DisplayNames(["en"], { type: "region" }).of(a.countryCode) ??
      a.countryCode)
    : undefined
  return [
    a.address1,
    a.address2,
    [a.city, a.province, a.postalCode].filter(Boolean).join(", "),
    country,
  ]
    .filter(Boolean)
    .join(", ")
}
