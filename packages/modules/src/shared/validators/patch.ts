import { z } from "zod"
import { entityId } from "./primitives"

const stripUndefined = <T extends Record<string, unknown>>(value: T): T =>
  Object.fromEntries(
    Object.entries(value).filter(([, v]) => v !== undefined)
  ) as T

/**
 * PATCH: every key optional, unknown keys rejected, and `undefined` values dropped, so
 * after parsing, the keys present ARE the changes (`null` is a real change: it clears).
 */
export const patchOf = <S extends z.ZodRawShape>(shape: S) =>
  z
    .strictObject(shape)
    .partial()
    .transform(stripUndefined)
    .refine((v) => Object.keys(v).length > 0, "Nothing to update")

/** The tRPC envelope for an addressed update. Routers only: services take (actor, id, patch). */
export const addressed = <P extends z.ZodType>(patch: P) =>
  z.strictObject({ id: entityId, patch })
