import { z } from "zod"

export const FILTER_OPS = [
  "is",
  "is_not",
  "contains",
  "not_contains",
  "starts_with",
  "gt",
  "gte",
  "lt",
  "lte",
  "between",
  "in",
  "not_in",
  "is_set",
  "is_not_set",
] as const
export type FilterOp = (typeof FILTER_OPS)[number]

export const MAX_FILTER_DEPTH = 3
export const MAX_FILTER_CONDITIONS = 20
const MAX_IN_VALUES = 50

export type FilterCondition = {
  type: "condition"
  field: string
  op: FilterOp
  value?: unknown
}
export type FilterGroup = {
  type: "group"
  op: "and" | "or"
  children: FilterNode[]
}
export type FilterNode = FilterCondition | FilterGroup

const conditionSchema = z.strictObject({
  type: z.literal("condition"),
  field: z.string().min(1).max(64),
  op: z.enum(FILTER_OPS),
  value: z.unknown().optional(),
})

const groupSchema: z.ZodType<FilterGroup> = z.lazy(() =>
  z.strictObject({
    type: z.literal("group"),
    op: z.enum(["and", "or"]),
    children: z.array(nodeSchema).min(1).max(MAX_FILTER_CONDITIONS),
  })
)
const nodeSchema: z.ZodType<FilterNode> = z.lazy(() =>
  z.union([conditionSchema, groupSchema])
)

export type FieldDef = { ops: readonly FilterOp[]; value: z.ZodType } // `value` validates ONE value
export type FilterRegistry = Record<string, FieldDef>

const NO_VALUE: readonly FilterOp[] = ["is_set", "is_not_set"]
const MANY: readonly FilterOp[] = ["in", "not_in"]

/** Validates structure, then every condition against the registry, and returns the tree with normalized values. */
export const filterOf = (registry: FilterRegistry) =>
  groupSchema.transform((root, ctx): FilterGroup => {
    let conditions = 0
    const fail = (path: (string | number)[], message: string) =>
      ctx.addIssue({ code: "custom", path, message })

    const parseValue = (
      schema: z.ZodType,
      value: unknown,
      path: (string | number)[]
    ) => {
      const result = schema.safeParse(value)
      if (!result.success)
        fail(path, result.error.issues[0]?.message ?? "Invalid value")
      return result.success ? result.data : value
    }

    const walk = (
      node: FilterNode,
      path: (string | number)[],
      depth: number
    ): FilterNode => {
      if (node.type === "group") {
        if (depth > MAX_FILTER_DEPTH)
          fail(path, `Filters can be nested at most ${MAX_FILTER_DEPTH} levels`)
        return {
          ...node,
          children: node.children.map((c, i) =>
            walk(c, [...path, "children", i], depth + 1)
          ),
        }
      }

      if (++conditions > MAX_FILTER_CONDITIONS)
        fail(path, "Too many filter conditions")
      // hasOwn: a field called "__proto__" or "constructor" must not resolve to something inherited
      if (!Object.hasOwn(registry, node.field)) {
        fail([...path, "field"], "You can't filter on this field")
        return node
      }
      const def = registry[node.field]!
      if (!def.ops.includes(node.op)) {
        fail([...path, "op"], "That filter isn't available for this field")
        return node
      }

      const at = [...path, "value"]
      if (NO_VALUE.includes(node.op)) {
        if (node.value !== undefined) fail(at, "This filter takes no value")
        return { ...node, value: undefined }
      }
      if (MANY.includes(node.op))
        return {
          ...node,
          value: parseValue(
            z.array(def.value).min(1).max(MAX_IN_VALUES),
            node.value,
            at
          ),
        }
      if (node.op === "between")
        return {
          ...node,
          value: parseValue(z.tuple([def.value, def.value]), node.value, at),
        }
      return { ...node, value: parseValue(def.value, node.value, at) }
    }

    return walk(root, [], 1) as FilterGroup
  })
