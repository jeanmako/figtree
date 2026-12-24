import { z } from "zod"
import { clientTypeEnum } from "@figtree/db/schemas"
import {
  addressSchema,
  emailSchema,
  emptyToNull,
  emptyToUndefined,
  phoneSchema,
} from "../../shared/validators"

const entityId = z.string().trim().min(1).max(64)
const name = z.string().trim().min(1).max(160)
const note = z.string().trim().max(5000)

const clientSince = z.iso
  .date()
  .refine(
    (d) => d <= new Date().toISOString().slice(0, 10),
    "Can't be in the future"
  )

const newPersonShape = {
  name,
  email: z.preprocess(emptyToUndefined, emailSchema.optional()),
  phone: z.preprocess(emptyToUndefined, phoneSchema.optional()),
}
export const newPersonInput = z.strictObject(newPersonShape)

/** Link an existing person, or create a new one (the email-exists conflict tells the UI to switch to link). */
export const personSourceInput = z.discriminatedUnion("mode", [
  z.strictObject({ mode: z.literal("link"), personId: entityId }),
  z.strictObject({ mode: z.literal("new"), ...newPersonShape }),
])

export const updatePersonInput = z.strictObject({
  id: entityId,
  patch: z
    .strictObject({
      name,
      email: z.preprocess(emptyToNull, emailSchema.nullable()), // null clears
      phone: z.preprocess(emptyToNull, phoneSchema.nullable()),
    })
    .partial()
    .refine((v) => Object.keys(v).length > 0, "Nothing to update"),
})

export const personIdInput = z.strictObject({ id: entityId })
export const searchPeopleInput = z.strictObject({
  q: z.string().trim().min(1).max(100),
  limit: z.number().int().min(1).max(25).default(10),
})

const clientDetails = {
  note: z.preprocess(emptyToUndefined, note.optional()),
  clientSince: z.preprocess(emptyToUndefined, clientSince.optional()),
  address: addressSchema.optional(),
}

export const createIndividualClientInput = z.strictObject({
  person: personSourceInput,
  ...clientDetails,
})
export const createCompanyClientInput = z.strictObject({
  name,
  legalName: z.preprocess(emptyToUndefined, name.optional()),
  ...clientDetails,
})

/** `type` is deliberately absent: it is immutable, and the strict object rejects it. */
export const updateClientInput = z.strictObject({
  id: entityId,
  patch: z
    .strictObject({
      name,
      legalName: z.preprocess(emptyToNull, name.nullable()),
      note: z.preprocess(emptyToNull, note.nullable()),
      clientSince: z.preprocess(emptyToNull, clientSince.nullable()),
      address: addressSchema.nullable(),
    })
    .partial()
    .refine((v) => Object.keys(v).length > 0, "Nothing to update"),
})

export const clientIdInput = z.strictObject({ id: entityId })

export const listClientsInput = z.strictObject({
  q: z.string().trim().max(100).optional(),
  type: z.enum(clientTypeEnum.enumValues).optional(),
  archived: z.enum(["active", "archived", "all"]).default("active"),
  page: z.number().int().min(1).default(1),
  pageSize: z.number().int().min(1).max(100).default(25),
})
