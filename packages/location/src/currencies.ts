import { z } from "zod"

/**
  This is Figtree's application-level supported currency list.
  It is not intended to represent every ISO 4217 currency.
  Payment-provider support and restrictions should be maintained separately.
*/

export const SUPPORTED_CURRENCIES = [
  "USD",
  "EUR",
  "GBP",
  "CAD",
  "AUD",
  "AED",
  "AFN",
  "ALL",
  "AMD",
  "ANG",
  "AOA",
  "ARS",
  "AWG",
  "AZN",
  "BAM",
  "BBD",
  "BDT",
  "BGN",
  "BIF",
  "BMD",
  "BND",
  "BOB",
  "BRL",
  "BSD",
  "BWP",
  "BYN",
  "BZD",
  "CDF",
  "CHF",
  "CLP",
  "CNY",
  "COP",
  "CRC",
  "CVE",
  "CZK",
  "DJF",
  "DKK",
  "DOP",
  "DZD",
  "EGP",
  "ETB",
  "FJD",
  "FKP",
  "GEL",
  "GIP",
  "GMD",
  "GNF",
  "GTQ",
  "GYD",
  "HKD",
  "HNL",
  "HTG",
  "HUF",
  "IDR",
  "ILS",
  "INR",
  "ISK",
  "JMD",
  "JPY",
  "KES",
  "KGS",
  "KHR",
  "KMF",
  "KRW",
  "KWD",
  "KYD",
  "KZT",
  "LAK",
  "LBP",
  "LKR",
  "LRD",
  "LSL",
  "MAD",
  "MDL",
  "MGA",
  "MKD",
  "MMK",
  "MNT",
  "MOP",
  "MUR",
  "MVR",
  "MWK",
  "MXN",
  "MYR",
  "MZN",
  "NAD",
  "NGN",
  "NIO",
  "NOK",
  "NPR",
  "NZD",
  "OMR",
  "PAB",
  "PEN",
  "PGK",
  "PHP",
  "PKR",
  "PLN",
  "PYG",
  "QAR",
  "RON",
  "RSD",
  "RUB",
  "RWF",
  "SAR",
  "SBD",
  "SCR",
  "SEK",
  "SGD",
  "SHP",
  "SLE",
  "SOS",
  "SRD",
  "STN",
  "SZL",
  "THB",
  "TJS",
  "TND",
  "TOP",
  "TRY",
  "TTD",
  "TWD",
  "TZS",
  "UAH",
  "UGX",
  "UYU",
  "UZS",
  "VND",
  "VUV",
  "WST",
  "XAF",
  "XCD",
  "XOF",
  "XPF",
  "YER",
  "ZAR",
  "ZMW",
  "XCG",
] as const

export type CurrencyCode = (typeof SUPPORTED_CURRENCIES)[number]

export type Currency = {
  readonly code: CurrencyCode
  readonly name: string
  readonly symbol: string
}

export const currencyCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .pipe(
    z.enum(SUPPORTED_CURRENCIES, {
      error: "Please select a currency",
    })
  )

const supportedCurrencySet: ReadonlySet<string> = new Set(SUPPORTED_CURRENCIES)

const currencyNameOverrides: Partial<Record<CurrencyCode, string>> = {
  AED: "UAE Dirham",
  BAM: "Bosnian Convertible Mark",
  XCG: "Caribbean Guilder",
}

const pinnedCurrencies: readonly CurrencyCode[] = ["USD", "EUR", "GBP"]

export function getCurrencyName(code: CurrencyCode, locale = "en-US"): string {
  const override = currencyNameOverrides[code]

  if (override) return override

  try {
    return (
      new Intl.DisplayNames([locale], {
        type: "currency",
      }).of(code) ?? code
    )
  } catch {
    return code
  }
}

export function getCurrencySymbol(
  code: CurrencyCode,
  locale = "en-US"
): string {
  try {
    return (
      new Intl.NumberFormat(locale, {
        style: "currency",
        currency: code,
      })
        .formatToParts(0)
        .find((part) => part.type === "currency")?.value ?? code
    )
  } catch {
    return code
  }
}

export function formatCurrency(
  amount: number,
  code: CurrencyCode,
  locale = "en-US"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: code,
  }).format(amount)
}

export function normalizeCurrencyCode(
  value: string | null | undefined
): CurrencyCode | null {
  if (typeof value !== "string") return null

  const normalized = value.trim().toUpperCase()

  if (!supportedCurrencySet.has(normalized)) return null

  return normalized as CurrencyCode
}

export const currencies: Readonly<Record<CurrencyCode, Currency>> =
  Object.freeze(
    Object.fromEntries(
      SUPPORTED_CURRENCIES.map((code) => [
        code,
        Object.freeze({
          code,
          name: getCurrencyName(code),
          symbol: getCurrencySymbol(code),
        }),
      ])
    ) as Record<CurrencyCode, Currency>
  )

export const currencyCodes: readonly CurrencyCode[] = SUPPORTED_CURRENCIES

export const ALL_CURRENCY_ITEMS: readonly Currency[] = Object.freeze(
  Object.values(currencies).sort((a, b) => {
    const aPin = pinnedCurrencies.indexOf(a.code)
    const bPin = pinnedCurrencies.indexOf(b.code)

    if (aPin !== -1 && bPin !== -1) return aPin - bPin
    if (aPin !== -1) return -1
    if (bPin !== -1) return 1

    return a.name.localeCompare(b.name)
  })
)

export function getCurrencies(): readonly Currency[] {
  return ALL_CURRENCY_ITEMS
}

export function getCurrency(code: CurrencyCode): Currency {
  return currencies[code]
}
