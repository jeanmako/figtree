import { randomInt } from "node:crypto"
import slugify from "@sindresorhus/slugify"
import { generateUsername } from "unique-username-generator"
import { MAX_SLUG_LENGTH } from "@figtree/lib/slugs"

export function slugFromName(name: string): string {
  return slugify(name, { decamelize: false })
    .slice(0, MAX_SLUG_LENGTH)
    .replace(/-+$/, "")
}

/** Fallback like "crass-bleat-6339": words, a dash, then four digits. */
export function randomSlug(): string {
  // Words only (0 digits), leaving room for "-NNNN"
  const words = generateUsername("-", 0, MAX_SLUG_LENGTH - 5)
  const digits = randomInt(1000, 10000)

  return slugify(`${words}-${digits}`)
    .slice(0, MAX_SLUG_LENGTH)
    .replace(/-+$/, "")
}
