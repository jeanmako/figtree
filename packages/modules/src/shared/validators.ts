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
  .min(MIN_SLUG_LENGTH, "Slug must be at least 3 characters")
  .max(MAX_SLUG_LENGTH, "Slug must be less than 64 characters")
  .transform((v) => slugify(v))
  .refine((v) => validSlugRegex.test(v), { message: "Invalid slug format" })
  .refine(async (v) => !RESERVED_SLUGS.has(v), {
    message: "Cannot use reserved slugs",
  })

export { httpsUrl, emailField, slugSchema }
