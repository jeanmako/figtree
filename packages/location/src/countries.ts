import { z } from "zod"

import {
  countries,
  type CountryCode,
  type CountryCurrencyCode,
} from "./countries.data"

export { countries }
export type {
  Country,
  CountryCode,
  CountryCurrencyCode,
  CountryCurrency,
  CountryData,
} from "./countries.data"

export type CountryInfo = {
  code: CountryCode
  name: string
  flag: string
  currencies: CountryCurrencyCode[]
  languages: string[]
}

const regionNames = new Intl.DisplayNames(["en"], { type: "region" })

const exceptionalCountryNames: Partial<Record<CountryCode, string>> = {
  XK: "Kosovo",
}

export function getCountryName(code: CountryCode): string {
  const normalizedCode = code.toUpperCase() as CountryCode
  const name =
    exceptionalCountryNames[normalizedCode] ?? regionNames.of(normalizedCode)

  return name && name !== normalizedCode ? name : normalizedCode
}

export const countriesByCode = Object.fromEntries(
  countries.map((country) => [
    country.code,
    {
      code: country.code,
      name: getCountryName(country.code),
      flag: country.flag,
      currencies: Object.keys(country.currencies) as CountryCurrencyCode[],
      languages: [...country.languages],
    },
  ])
) as Record<CountryCode, CountryInfo>

export const countryCodes = countries.map((country) => country.code) as [
  CountryCode,
  ...CountryCode[],
]

export const countryNames = Object.fromEntries(
  Object.values(countriesByCode).map((country) => [country.code, country.name])
) as Record<CountryCode, string>

export const countryFlags = Object.fromEntries(
  Object.values(countriesByCode).map((country) => [country.code, country.flag])
) as Record<CountryCode, string>

export const countryCurrencies = Object.fromEntries(
  Object.values(countriesByCode).map((country) => [
    country.code,
    country.currencies,
  ])
) as Record<CountryCode, CountryCurrencyCode[]>

export const countryLanguages = Object.fromEntries(
  Object.values(countriesByCode).map((country) => [
    country.code,
    country.languages,
  ])
) as Record<CountryCode, string[]>

export const countryList = Object.values(countriesByCode).sort((a, b) =>
  a.name.localeCompare(b.name, "en")
)

// Zod schemas

export const countryCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .pipe(
    z.enum(countryCodes, {
      error: "Please select a country",
    })
  )

export function getCountries(): CountryInfo[] {
  return countryList
}

export function getCountry(code: string): CountryInfo | undefined {
  return Object.hasOwn(countriesByCode, code)
    ? countriesByCode[code as CountryCode]
    : undefined
}

export function isCountryCode(code: string): code is CountryCode {
  return Object.hasOwn(countriesByCode, code)
}

export function getCountryCurrencies(code: string): CountryCurrencyCode[] {
  return getCountry(code)?.currencies ?? []
}

export function getCountryLanguages(code: string): string[] {
  return getCountry(code)?.languages ?? []
}
