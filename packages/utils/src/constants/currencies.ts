/**
Official Stripe-supported charge currencies (ISO 4217).
Source: https://docs.stripe.com/currencies
*/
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
  "jod",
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
] as const;

export type CurrencyCode = (typeof SUPPORTED_CURRENCIES)[number];

export const currencyCodes = [
  ...new Set(Object.values(SUPPORTED_CURRENCIES)),
] as [CurrencyCode, ...CurrencyCode[]];

export type CurrencyItem = {
  code: CurrencyCode;
  label: string;
  lowerCode: string;
  lowerLabel: string;
};

// Singleton Intl instance to avoid CPU re-creation costs (Inspired by Polar-sh)
const formatter =
  typeof window !== "undefined"
    ? new Intl.DisplayNames(["en-US"], { type: "currency" })
    : null;

const labelOverrides: Record<string, string> = {
  aed: "UAE Dirham",
  bam: "Bosnian Convertible Mark",
  xcg: "Caribbean Guilder",
};

const pinnedCodes: string[] = ["usd", "eur", "gbp"];

export const ALL_CURRENCY_ITEMS: CurrencyItem[] = SUPPORTED_CURRENCIES.map(
  (code) => {
    const cleanCode = code.trim(); // Defensive trim
    const label =
      labelOverrides[cleanCode] ??
      formatter?.of(cleanCode.toUpperCase()) ??
      cleanCode.toUpperCase();

    return {
      code: cleanCode as CurrencyCode,
      label,
      lowerCode: cleanCode.toLowerCase(),
      lowerLabel: label.toLowerCase(),
    };
  },
).sort((a, b) => {
  const aPin = pinnedCodes.indexOf(a.code);
  const bPin = pinnedCodes.indexOf(b.code);

  if (aPin !== -1 && bPin !== -1) return aPin - bPin;
  if (aPin !== -1) return -1;
  if (bPin !== -1) return 1; // Fixed bug: was previously checking aPin again
  return a.label.localeCompare(b.label);
});

export const uniqueCurrencies = ALL_CURRENCY_ITEMS.map((item) => item.code);

/**
Zero-Decimal Currencies (in lowercase)
*/
export const ZERO_DECIMAL_CURRENCIES = new Set<string>([
  "bif",
  "clp",
  "djf",
  "gnf",
  "jpy",
  "kmf",
  "krw",
  "mga",
  "pyg",
  "rwf",
  "ugx",
  "vnd",
  "vuv",
  "xaf",
  "xof",
  "xpf",
]);

/**
Three-Decimal Currencies (in lowercase)
Must be multiplied by 100 in Stripe API requests, but the remaining decimal
gets rounded off or truncated by Stripe.
*/
export const THREE_DECIMAL_CURRENCIES = new Set<string>([
  "bhd",
  "jod",
  "kwd",
  "omr",
  "tnd",
]);

/**
Stripe Minimum Charge Amounts (in major units, e.g., $0.50 USD)
Stripe enforces these minimums to ensure fees don't exceed the charge amount.
*/
export const MINIMUM_AMOUNTS: Record<string, number> = {
  usd: 0.5,
  aed: 2.0,
  ars: 0.5,
  aud: 0.5,
  brl: 0.5,
  cad: 0.5,
  chf: 0.5,
  cop: 0.5,
  czk: 15.0,
  dkk: 2.5,
  eur: 0.5,
  gbp: 0.3,
  hkd: 4.0,
  huf: 175.0,
  idr: 0.5,
  ils: 0.5,
  inr: 0.5,
  jpy: 50,
  krw: 50,
  mxn: 10.0,
  myr: 2.0,
  nok: 3.0,
  nzd: 0.5,
  php: 0.5,
  pln: 2.0,
  ron: 2.0,
  rub: 0.5,
  sek: 3.0,
  sgd: 0.5,
  thb: 10.0,
  zar: 0.5,
};

export function isZeroDecimalCurrency(currency: string): boolean {
  return ZERO_DECIMAL_CURRENCIES.has(currency.toLowerCase().trim());
}

/**
Converts standard human amounts (e.g. 10.50 usd or 500 jpy) into
standard integer amounts expected by Stripe's API.
*/
export function toStripeAmount(amount: number, currency: CurrencyCode): number {
  if (isZeroDecimalCurrency(currency)) {
    return Math.round(amount);
  }
  return Math.round(amount * 100);
}

/**
Converts Stripe integer amounts back into human-readable floats.
*/
export function fromStripeAmount(
  stripeAmount: number,
  currency: CurrencyCode,
): number {
  if (isZeroDecimalCurrency(currency)) {
    return stripeAmount;
  }
  return stripeAmount / 100;
}

/**
Validates if an amount meets Stripe's minimum charge requirement.
*/
export function meetsStripeMinimum(
  amount: number,
  currency: CurrencyCode,
): boolean {
  const min = MINIMUM_AMOUNTS[currency.toLowerCase().trim()] ?? 0.5; // Fallback ~$0.50
  return amount >= min;
}

export function getCurrencyName(currencyCode: string, locale?: string): string {
  const resolvedLocale =
    locale ?? (typeof navigator !== "undefined" ? navigator.language : "en-US");
  try {
    const displayNames = new Intl.DisplayNames([resolvedLocale], {
      type: "currency",
    });
    // DisplayNames expects uppercase ISO 4217 code (e.g. "USD")
    return (
      displayNames.of(currencyCode.toUpperCase()) ?? currencyCode.toUpperCase()
    );
  } catch {
    return currencyCode.toUpperCase();
  }
}

export function getCurrencySymbol(
  currencyCode = "USD",
  locale = "en-US",
): string {
  try {
    return (
      Intl.NumberFormat(locale, {
        style: "currency",
        currency: currencyCode,
      })
        .formatToParts(0)
        .find((part) => part.type === "currency")?.value ?? currencyCode
    );
  } catch {
    return currencyCode;
  }
}

export function normalizeCurrencyCode(
  currency: string | null | undefined,
): string {
  try {
    if (!currency) {
      return "USD";
    }

    if (typeof currency !== "string") {
      return "USD";
    }

    const normalized = currency.trim().toUpperCase();

    if (!normalized) {
      return "USD";
    }

    // If it's already a valid ISO 4217 code (3 uppercase letters), use it
    if (/^[A-Z]{3}$/.test(normalized)) {
      return normalized;
    }

    // Try to extract 3-letter code from strings like "US$" -> "USD"
    // Remove all non-alphanumeric characters and look for 3-letter pattern
    const cleaned = normalized.replace(/[^A-Z0-9]/g, "");
    if (cleaned.length >= 3) {
      // Try to find a 3-letter ISO code pattern
      const match = cleaned.match(/[A-Z]{3}/);
      if (match) {
        return match[0];
      }
    }

    // Default fallback
    return "USD";
  } catch (error) {
    console.warn(
      `Error normalizing currency code: ${currency}, falling back to USD`,
      error,
    );
    return "USD";
  }
}
