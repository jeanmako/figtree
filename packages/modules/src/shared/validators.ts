import z from "zod"
import slugify from "@sindresorhus/slugify"
import {
  validSlugRegex,
  RESERVED_SLUGS,
  MIN_SLUG_LENGTH,
  MAX_SLUG_LENGTH,
} from "@figtree/lib/slugs"
import { countryCodeSchema } from "@figtree/location/countries"
<<<<<<< Updated upstream
import parsePhoneNumberFromString from "libphonenumber-js"

export const emptyToUndefined = (v: string | undefined) =>
  v === "" ? undefined : v
export const emptyToNull = (v: string | null) => (v === "" ? null : v)
=======
>>>>>>> Stashed changes

export const httpsUrl = z.httpUrl()
export const optionalHttpsUrl = z.preprocess(
  emptyToUndefined,
  httpsUrl.optional()
)

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(254)
  .pipe(z.email({ error: "Enter a valid email address" }))

// Stored as E.164. Requires the country code ("+90 ..."): there is no workspace default here.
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

export const text = (max: number) =>
  z.string().trim().min(1, "This field is required").max(max)

export const optionalText = (max: number) =>
<<<<<<< Updated upstream
  z.preprocess(emptyToUndefined, text(max).optional())
=======
  z.preprocess(
    (v: string | undefined) => (v === "" ? undefined : v),
    text(max).optional()
  )
>>>>>>> Stashed changes

/**
 * TODO: Later move to a schema that can filter countries that require state/province, and postal code.
 * To filter through the countries registry.
 * Details saved inside the Address_requirements.txt file.
 */

export const addressSchema = z.strictObject({
  address1: text(200),
  address2: optionalText(200),
  city: text(100),
  province: optionalText(100),
  postalCode: optionalText(20),
  countryCode: countryCodeSchema,
})
