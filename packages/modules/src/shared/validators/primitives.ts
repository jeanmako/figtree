import z from "zod"
import slugify from "@sindresorhus/slugify"
import {
  validSlugRegex,
  RESERVED_SLUGS,
  MIN_SLUG_LENGTH,
  MAX_SLUG_LENGTH,
} from "@figtree/lib/slugs"
import { countryCodeSchema } from "@figtree/location/countries"
import { parsePhoneNumberFromString } from "libphonenumber-js/min"

export const entityId = z.string().trim().min(1).max(64)

/** Non-blank after trimming. Blank input is invalid here: the form layer decides what blank means. */
export const text = (max: number) => z.string().trim().min(1).max(max)

/** Stored form: lowercase, trimmed. The unique index matches on it, so it must always be normalized. */
export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(254)
  .pipe(z.email({ error: "Enter a valid email address" }))

/** Stored as E.164. Needs the country code ("+90 ..."): there is no per-request default country here. */
export const phoneSchema = z
  .string()
  .trim()
  .transform((value, ctx) => {
    const parsed = parsePhoneNumberFromString(value)
    if (!parsed?.isValid()) {
      ctx.addIssue({
        code: "custom",
        message: "Enter a valid phone number including the country code",
      })
      return z.NEVER
    }
    return parsed.number
  })

/**
 * Stored canonical (BCP 47): "en", "nl-NL".
 * TODO: Restrict to a z.enum of supported languages
 * once we decide which notification languages Figtree ships.
 */
export const localeSchema = z
  .string()
  .trim()
  .max(35)
  .transform((value, ctx) => {
    try {
      const [canonical] = Intl.getCanonicalLocales(value)
      if (canonical) return canonical
    } catch {
      // fall through to the issue below
    }
    ctx.addIssue({
      code: "custom",
      message: "Enter a valid language tag, like en or nl-NL",
    })
    return z.NEVER
  })

/**
 * Rendered as a link, so only http(s) can get through. "example.com" gets https://.
 * Anything else ("javascript:...", "data:...", "ftp://...") fails.
 */
export const websiteSchema = z
  .string()
  .trim()
  .min(1)
  .max(2048)
  .transform((value, ctx) => {
    const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(value)
    try {
      const url = new URL(hasScheme ? value : `https://${value}`)
      if (url.protocol !== "https:" && url.protocol !== "http:")
        throw new Error("scheme")
      if (!url.hostname.includes(".")) throw new Error("host")
      return url.href
    } catch {
      ctx.addIssue({ code: "custom", message: "Enter a valid website address" })
      return z.NEVER
    }
  })

export const isoDateNotFuture = z.iso
  .date()
  .refine(
    (d) => d <= new Date().toISOString().slice(0, 10),
    "Can't be in the future"
  )

export const slugSchema = z
  .string()
  // Normalize first so length, format, and reserved-word checks all run
  // against the value we actually save. Checking length on the raw input
  // lets "ab " (3 chars) pass min(3) and then submit as "ab".
  .transform((v) => slugify(v))
  .pipe(
    z
      .string()
      .min(
        MIN_SLUG_LENGTH,
        `Slug must be at least ${MIN_SLUG_LENGTH} characters`
      )
      .max(
        MAX_SLUG_LENGTH,
        `Slug must be at most ${MAX_SLUG_LENGTH} characters`
      )
      .regex(validSlugRegex, "Invalid slug format")
      .refine((v) => !RESERVED_SLUGS.has(v), "Cannot use reserved slugs")
  )

/**
 * TODO: Later move to a schema that can filter countries that require state/province, and postal code.
 * To filter through the countries registry.
 * Details saved inside the Address_requirements.txt file.
 */

export const addressSchema = z.strictObject({
  address1: text(200),
  address2: text(200).optional(),
  city: text(100),
  province: text(100).optional(),
  postalCode: text(20).optional(),
  countryCode: countryCodeSchema,
})
