export const SUPPORTED_CURRENCIES = [
  "usd",
  "eur",
  "gbp",
  "cad",
  "aud",
  "aed",
  "afn",
  "all",
  "amd",
  "ang",
  "aoa",
  "ars",
  "awg",
  "azn",
  "bam",
  "bbd",
  "bdt",
  "bgn",
  "bif",
  "bmd",
  "bnd",
  "bob",
  "brl",
  "bsd",
  "bwp",
  "byn",
  "bzd",
  "cdf",
  "chf",
  "clp",
  "cny",
  "cop",
  "crc",
  "cve",
  "czk",
  "djf",
  "dkk",
  "dop",
  "dzd",
  "egp",
  "etb",
  "fjd",
  "fkp",
  "gel",
  "gip",
  "gmd",
  "gnf",
  "gtq",
  "gyd",
  "hkd",
  "hnl",
  "htg",
  "huf",
  "idr",
  "ils",
  "inr",
  "isk",
  "jmd",
  "jpy",
  "kes",
  "kgs",
  "khr",
  "kmf",
  "krw",
  "kwd",
  "kyd",
  "kzt",
  "lak",
  "lbp",
  "lkr",
  "lrd",
  "lsl",
  "mad",
  "mdl",
  "mga",
  "mkd",
  "mmk",
  "mnt",
  "mop",
  "mur",
  "mvr",
  "mwk",
  "mxn",
  "myr",
  "mzn",
  "nad",
  "ngn",
  "nio",
  "nok",
  "npr",
  "nzd",
  "omr",
  "pab",
  "pen",
  "pgk",
  "php",
  "pkr",
  "pln",
  "pyg",
  "qar",
  "ron",
  "rsd",
  "rub",
  "rwf",
  "sar",
  "sbd",
  "scr",
  "sek",
  "sgd",
  "shp",
  "sle",
  "sos",
  "srd",
  "std",
  "szl",
  "thb",
  "tjs",
  "tnd",
  "top",
  "try",
  "ttd",
  "twd",
  "tzs",
  "uah",
  "ugx",
  "uyu",
  "uzs",
  "vnd",
  "vuv",
  "wst",
  "xaf",
  "xcd",
  "xof",
  "xpf",
  "yer",
  "zar",
  "zmw",
  "xcg",
] as const

export type CurrencyCode = (typeof SUPPORTED_CURRENCIES)[number]

export type Currency = {
  code: CurrencyCode
  name: string
  symbol: string
}

const currencyNameOverrides: Partial<Record<CurrencyCode, string>> = {
  aed: "UAE Dirham",
  bam: "Bosnian Convertible Mark",
  xcg: "Caribbean Guilder",
}

const pinnedCurrencies: CurrencyCode[] = ["usd", "eur", "gbp"]

const supportedCurrencySet: ReadonlySet<string> = new Set(SUPPORTED_CURRENCIES)

function getCurrencyDisplayName(code: CurrencyCode, locale = "en-US"): string {
  const override = currencyNameOverrides[code]

  if (override) return override

  try {
    return (
      new Intl.DisplayNames([locale], { type: "currency" }).of(
        code.toUpperCase()
      ) ?? code.toUpperCase()
    )
  } catch {
    return code.toUpperCase()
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
        currency: code.toUpperCase(),
      })
        .formatToParts(0)
        .find((part) => part.type === "currency")?.value ?? code.toUpperCase()
    )
  } catch {
    return code.toUpperCase()
  }
}

export function formatCurrency(
  amount: number,
  code: CurrencyCode,
  locale = "en-US"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: code.toUpperCase(),
  }).format(amount)
}

export function normalizeCurrencyCode(
  value: string | null | undefined
): CurrencyCode | null {
  if (typeof value !== "string") return null

  const normalized = value.trim().toLowerCase()

  if (!supportedCurrencySet.has(normalized)) return null

  return normalized as CurrencyCode
}

export const currencies: Record<CurrencyCode, Currency> = Object.fromEntries(
  SUPPORTED_CURRENCIES.map((code) => [
    code,
    {
      code,
      name: getCurrencyDisplayName(code),
      symbol: getCurrencySymbol(code),
    },
  ])
) as Record<CurrencyCode, Currency>

export const currencyCodes: CurrencyCode[] = [...SUPPORTED_CURRENCIES]

export const ALL_CURRENCY_ITEMS = Object.values(currencies).sort((a, b) => {
  const aPin = pinnedCurrencies.indexOf(a.code)
  const bPin = pinnedCurrencies.indexOf(b.code)

  if (aPin !== -1 && bPin !== -1) return aPin - bPin
  if (aPin !== -1) return -1
  if (bPin !== -1) return 1

  return a.name.localeCompare(b.name)
})

export function getCurrencies(): Currency[] {
  return ALL_CURRENCY_ITEMS
}

export function getCurrency(code: CurrencyCode): Currency {
  return currencies[code]
}
