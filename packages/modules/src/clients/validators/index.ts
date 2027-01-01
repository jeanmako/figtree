import { z } from "zod"
import { clientTypeEnum } from "@figtree/db/schemas"
import {
  addressSchema,
  emailSchema,
  entityId,
  isoDateNotFuture,
  localeSchema,
  phoneSchema,
  text,
  websiteSchema,
} from "../../shared/validators/primitives"
import { addressed, patchOf } from "../../shared/validators/patch"
import { CLIENT_SORT_KEYS, TEXT_OPS } from "../types"
import {
  archivedShape,
  pageShape,
  searchShape,
  sortOf,
} from "../../shared/validators/list"
import { filterOf, FilterRegistry } from "../../shared/validators/filter"

const note = text(5000)

const personFields = {
  firstName: text(80),
  lastName: text(80).nullable(),
  email: emailSchema.nullable(),
  phone: phoneSchema.nullable(),
  locale: localeSchema.nullable(),
}

export const newPersonSchema = z.strictObject(personFields)

/** Link an existing person, or create one. An email-exists conflict tells the UI to switch to link. */
export const personSourceSchema = z.discriminatedUnion("mode", [
  z.strictObject({ mode: z.literal("link"), personId: entityId }),
  z.strictObject({ mode: z.literal("new"), ...personFields }),
])

export const personPatch = patchOf({
  firstName: text(80),
  lastName: text(80).nullable(),
  email: emailSchema.nullable(),
  phone: phoneSchema.nullable(),
  locale: localeSchema.nullable(),
})
export const personUpdateSchema = addressed(personPatch)

export const personIdSchema = z.strictObject({ id: entityId })

export const peopleSearchSchema = z.strictObject({
  q: z.string().trim().min(1).max(100),
  limit: z.number().int().min(1).max(25).default(10),
})

const clientDetails = {
  note: note.nullable(),
  website: websiteSchema.nullable(),
  clientSince: isoDateNotFuture.nullable(),
  address: addressSchema.nullable(),
}

export const clientDetailsSchema = z.strictObject(clientDetails) // used only for its type

/** An individual's `name` is derived from the person (first + last), so it is not an input here. */
export const individualClientCreateSchema = z.strictObject({
  person: personSourceSchema,
  ...clientDetails,
})

export const companyClientCreateSchema = z.strictObject({
  name: text(160),
  legalName: text(160).optional(),
  ...clientDetails,
})

/**
 * `type` is deliberately absent (immutable): the strict object rejects it.
 * `name` and `legalName` are company-only. The service rejects them for individuals,
 * whose name comes from the person record.
 */
export const clientPatch = patchOf({
  name: text(160),
  legalName: text(160).nullable(),
  note: note.nullable(),
  website: websiteSchema.nullable(),
  clientSince: isoDateNotFuture.nullable(),
  address: addressSchema.nullable(),
})
export const clientUpdateSchema = addressed(clientPatch)

export const clientIdSchema = z.strictObject({ id: entityId })

export const clientFilterFields = {
  name: { ops: TEXT_OPS, value: text(160) },
  type: {
    ops: ["is", "is_not", "in", "not_in"],
    value: z.enum(clientTypeEnum.enumValues),
  },
  email: {
    ops: [...TEXT_OPS, "is_set", "is_not_set"], // individuals only: companies have no email here
    value: z.string().trim().toLowerCase().min(1).max(254), // not emailSchema: "contains" needs partial values
  },
  clientSince: {
    ops: ["is", "gt", "gte", "lt", "lte", "between", "is_set", "is_not_set"],
    value: z.iso.date(), // not isoDateNotFuture: filtering by a future date is harmless
  },
} satisfies FilterRegistry

export const clientsListSchema = z.strictObject({
  ...searchShape,
  ...archivedShape,
  ...pageShape,
  sort: sortOf(CLIENT_SORT_KEYS, { key: "name", dir: "asc" }),
  filter: filterOf(clientFilterFields).optional(),
})

// `isMainContact` is an INSTRUCTION, not a stored column: the service turns it into a
// change of companies.main_contact_id. On read it is derived from that pointer.
export const companyContactAddSchema = z.strictObject({
  clientId: entityId,
  person: personSourceSchema,
  title: text(120).optional(),
  isMainContact: z.boolean().optional(), // omitted: the first active contact becomes main
})

export const companyContactPatch = patchOf({
  title: text(120).nullable(),
  isMainContact: z.boolean(), // true = make main, false = stop being main (no-op for a non-main contact)
})
export const companyContactUpdateSchema = addressed(companyContactPatch)

export const companyContactIdSchema = z.strictObject({ id: entityId })
export const companyContactsListSchema = z.strictObject({
  clientId: entityId,
  archived: z.enum(["active", "archived", "all"]).default("active"),
})
