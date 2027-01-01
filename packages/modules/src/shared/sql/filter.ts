import {
  and,
  eq,
  gt,
  gte,
  ilike,
  inArray,
  isNotNull,
  isNull,
  lt,
  lte,
  ne,
  not,
  notInArray,
  or,
  type SQL,
} from "drizzle-orm"
import type { FilterNode } from "../validators/filter"
import { escapeLike } from "../sql"

export type FilterColumns = Record<string, Parameters<typeof eq>[0]>

export function compileFilter(
  node: FilterNode,
  columns: FilterColumns
): SQL | undefined {
  if (node.type === "group") {
    const parts = node.children
      .map((c) => compileFilter(c, columns))
      .filter((p): p is SQL => p !== undefined)
    if (parts.length === 0) return undefined
    return node.op === "and" ? and(...parts) : or(...parts)
  }

  const col = columns[node.field]
  if (!col) throw new Error(`Filter field without a column: ${node.field}`)
  const v = node.value as never // already validated and normalized by filterOf
  const text = (pattern: string) => ilike(col as never, pattern)

  switch (node.op) {
    case "is":
      return eq(col, v)
    // Negative operators INCLUDE rows where the column is NULL: "email is not x" should list people without an email too
    case "is_not":
      return or(isNull(col as never), ne(col, v))
    case "contains":
      return text(`%${escapeLike(String(v))}%`)
    case "not_contains":
      return or(isNull(col as never), not(text(`%${escapeLike(String(v))}%`)))
    case "starts_with":
      return text(`${escapeLike(String(v))}%`)
    case "gt":
      return gt(col, v)
    case "gte":
      return gte(col, v)
    case "lt":
      return lt(col, v)
    case "lte":
      return lte(col, v)
    case "between": {
      const [a, b] = v as [never, never]
      return and(gte(col, a), lte(col, b))
    }
    case "in":
      return inArray(col as never, v as never[])
    case "not_in":
      return or(isNull(col as never), notInArray(col as never, v as never[]))
    case "is_set":
      return isNotNull(col as never)
    case "is_not_set":
      return isNull(col as never)
  }
}
