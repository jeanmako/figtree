import { z } from "zod"

export const PAGE_SIZE_DEFAULT = 25
export const PAGE_SIZE_MAX = 100

export const pageShape = {
  page: z.number().int().min(1).max(1000).default(1),
  pageSize: z
    .number()
    .int()
    .min(1)
    .max(PAGE_SIZE_MAX)
    .default(PAGE_SIZE_DEFAULT),
}

export const cursorShape = {
  cursor: z.string().min(1).max(512).optional(),
  limit: z.number().int().min(1).max(PAGE_SIZE_MAX).default(PAGE_SIZE_DEFAULT),
}

export const searchShape = { q: z.string().trim().min(1).max(100).optional() }

export const archivedShape = {
  archived: z.enum(["active", "archived", "all"]).default("active"),
}

/** Sort by PUBLIC keys. The repo maps each key to an expression. */
export const sortOf = <const K extends readonly [string, ...string[]]>(
  keys: K,
  fallback: { key: K[number]; dir: "asc" | "desc" }
) =>
  z
    .strictObject({ key: z.enum(keys), dir: z.enum(["asc", "desc"]) })
    .default(fallback)

export type Page<T> = {
  items: T[]
  total: number
  page: number
  pageSize: number
  pageCount: number
  hasNext: boolean
  hasPrevious: boolean
}

export const toPage = <T>(
  items: T[],
  total: number,
  page: number,
  pageSize: number
): Page<T> => {
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  return {
    items,
    total,
    page,
    pageSize,
    pageCount,
    hasNext: page < pageCount,
    hasPrevious: page > 1,
  }
}
