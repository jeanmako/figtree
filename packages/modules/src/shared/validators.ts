import z from "zod"
import slugify from "@sindresorhus/slugify"
import {
  validSlugRegex,
  RESERVED_SLUGS,
  MIN_SLUG_LENGTH,
  MAX_SLUG_LENGTH,
} from "@figtree/lib/slugs"

const httpsUrl = z
  .url()
  .max(2048)
  .refine((u) => u.startsWith("https://"), "Use an https:// URL")

const emailField = z.string().trim().pipe(z.email())

const slugSchema = z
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

const text = (max: number) =>
  z.string().trim().min(1, "This field is required").max(max)

const optionalText = (max: number) =>
  z.preprocess(
    (v: string | undefined) => (v === "" ? undefined : v),
    text(max).optional()
  )

export { httpsUrl, emailField, slugSchema, text, optionalText }
