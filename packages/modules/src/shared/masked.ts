import { sql, type AnyColumn } from "drizzle-orm"

/**
 * Masks inside SQL, so the raw value is never selected on this read path.
 * Values shorter than 2x `visible` get no hint at all.
 */
export const maskedColumn = (column: AnyColumn, visible = 4) => ({
  isSet: sql<boolean>`${column} IS NOT NULL AND ${column} <> ''`,
  hint: sql<
    string | null
  >`CASE WHEN length(${column}) >= ${visible * 2} THEN right(${column}, ${visible}) END`,
})
