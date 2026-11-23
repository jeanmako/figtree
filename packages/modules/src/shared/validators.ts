import z from "zod"
import slugify from "@sindresorhus/slugify"
import { validSlugRegex, RESERVED_SLUGS } from "@figtree/lib/reserved-slugs"

const httpsUrl = z
  .url()
  .max(2048)
  .refine((u) => u.startsWith("https://"), "Use an https:// URL")
const emailField = z.string().trim().pipe(z.email())

const slugValidator = z
  .string()
  .min(3, "Slug must be at least 3 characters")
  .max(64, "Slug must be less than 64 characters")
  .transform((v) => slugify(v))
  .refine((v) => validSlugRegex.test(v), { message: "Invalid slug format" })
  .refine(async (v) => !RESERVED_SLUGS.has(v), {
    message: "Cannot use reserved slugs",
  })

export { httpsUrl, emailField, slugValidator }
