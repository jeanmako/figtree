import type { z } from "zod"
import type { AddressType, ClientType } from "@figtree/db/schemas"
import type * as v from "../validators"

export type NewPersonInput = z.output<typeof v.newPersonSchema>
export type PersonSource = z.output<typeof v.personSourceSchema>
export type PersonPatch = z.output<typeof v.personPatch>
export type PeopleSearchInput = z.output<typeof v.peopleSearchSchema>

export type ClientDetailsInput = z.output<typeof v.clientDetailsSchema>
export type IndividualClientCreateInput = z.output<
  typeof v.individualClientCreateSchema
>
export type CompanyClientCreateInput = z.output<
  typeof v.companyClientCreateSchema
>
export type ClientPatch = z.output<typeof v.clientPatch>
export type ClientsListInput = z.output<typeof v.clientsListSchema>

export type CompanyContactAddInput = z.output<typeof v.companyContactAddSchema>
export type CompanyContactPatch = z.output<typeof v.companyContactPatch>
export type CompanyContactsListInput = z.output<
  typeof v.companyContactsListSchema
>

export const CLIENT_SORT_KEYS = ["name", "clientSince", "createdAt"] as const
export type ClientSortKey = (typeof CLIENT_SORT_KEYS)[number]

export const TEXT_OPS = [
  "is",
  "is_not",
  "contains",
  "not_contains",
  "starts_with",
] as const

/** The stored columns. */
export type PersonRecord = {
  id: string
  firstName: string
  lastName: string | null
  email: string | null
  phone: string | null
  locale: string | null
}

/** What leaves the services: the record plus the one derived field (formatPersonName). */
export type PersonSummary = PersonRecord & { displayName: string }

type ClientBase = {
  id: string
  name: string // individuals: the person's display name, synced by the person service
  note: string | null
  website: string | null
  clientSince: string | null
  address: AddressType | null
  archivedAt: Date | null
  createdAt: Date
  updatedAt: Date
}

/** Discriminated on `type`. Derived from the enum, so a renamed value is a compile error here. */
export type Client =
  | (ClientBase & {
      type: Extract<ClientType, "individual">
      person: PersonSummary
    })
  | (ClientBase & {
      type: Extract<ClientType, "company">
      legalName: string | null
      mainContactId: string | null
    })

/** createdBy and workspaceId never appear in any response type. */

export type ClientListItem = Pick<
  ClientBase,
  "id" | "name" | "archivedAt" | "createdAt"
> & {
  type: ClientType
  email: string | null // individuals only
  phone: string | null
}

/** The membership row. */
export type CompanyContact = {
  id: string
  clientId: string
  personId: string
  title: string | null
  archivedAt: Date | null
  createdAt: Date
}

/** Membership + the person's fields + derived `isMainContact` (from the company's pointer, never stored). */
export type CompanyContactView = CompanyContact &
  Omit<PersonSummary, "id"> & { isMainContact: boolean }

export type NewClientBase = ClientDetailsInput & {
  type: ClientType
  name: string
  createdBy: string
}
export type ClientBasePatch = Omit<ClientPatch, "legalName"> // legalName lives on the company row
export type ClientListQuery = Pick<
  ClientsListInput,
  "q" | "archived" | "sort" | "filter"
> & {
  limit: number
  offset: number
}
export type NewCompanyContact = Pick<
  CompanyContact,
  "clientId" | "personId" | "title"
>
