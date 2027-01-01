import {
  and,
  asc,
  count,
  eq,
  ilike,
  inArray,
  isNotNull,
  isNull,
  or,
  sql,
  type SQL,
} from "drizzle-orm"
import {
  client,
  clientCompany,
  clientIndividual,
  person,
} from "@figtree/db/schemas"
import type { Executor } from "@figtree/db"
import { escapeLike } from "../../shared/sql"
import type {
  Client,
  ClientBasePatch,
  ClientListItem,
  ClientListQuery,
  ClientSortKey,
  NewClientBase,
} from "../types"
import { toPersonSummary } from "./person.repo"
import { clientFilterFields } from "../validators"
import { compileFilter, FilterColumns } from "../../shared/sql/filter"

// Subtype joins. Every one is tied to the base row's workspace, so a join can't cross tenants.
const individualOn = and(
  eq(clientIndividual.clientId, client.id),
  eq(clientIndividual.workspaceId, client.workspaceId)
)
const personOn = and(
  eq(person.id, clientIndividual.personId),
  eq(person.workspaceId, client.workspaceId)
)
const companyOn = and(
  eq(clientCompany.clientId, client.id),
  eq(clientCompany.workspaceId, client.workspaceId)
)

// The registry (validators) and the columns (here) are tied together: a filter field with no column won't compile
const filterColumns = {
  name: client.name,
  type: client.type,
  email: person.email,
  clientSince: client.clientSince,
} satisfies Record<keyof typeof clientFilterFields, FilterColumns[string]>

const sortExpressions = {
  name: sql`lower(${client.name})`,
  clientSince: sql`${client.clientSince}`,
  createdAt: client.createdAt,
} satisfies Record<ClientSortKey, SQL | typeof client.createdAt>

const detailColumns = {
  id: client.id,
  type: client.type,
  name: client.name,
  note: client.note,
  website: client.website,
  clientSince: client.clientSince,
  address: client.address,
  archivedAt: client.archivedAt,
  createdAt: client.createdAt,
  updatedAt: client.updatedAt, // createdBy and workspaceId are never selected
  legalName: clientCompany.legalName,
  mainContactId: clientCompany.mainContactId,
  personId: person.id,
  personFirstName: person.firstName,
  personLastName: person.lastName,
  personEmail: person.email,
  personPhone: person.phone,
  personLocale: person.locale,
}

const selectDetail = (db: Executor) =>
  db
    .select(detailColumns)
    .from(client)
    .leftJoin(clientIndividual, individualOn)
    .leftJoin(person, personOn)
    .leftJoin(clientCompany, companyOn)

/** Inferred from the query itself, so it can't drift from the selected columns. */
type DetailRow = Awaited<ReturnType<typeof selectDetail>>[number]

function toClient(row: DetailRow): Client {
  const base = {
    id: row.id,
    name: row.name,
    note: row.note,
    website: row.website,
    clientSince: row.clientSince,
    address: row.address,
    archivedAt: row.archivedAt,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
  if (row.type === "individual") {
    if (!row.personId || row.personFirstName === null) {
      throw new Error(`Individual client ${row.id} has no person`)
    }
    return {
      ...base,
      type: "individual",
      person: toPersonSummary({
        id: row.personId,
        firstName: row.personFirstName,
        lastName: row.personLastName,
        email: row.personEmail,
        phone: row.personPhone,
        locale: row.personLocale,
      }),
    }
  }
  return {
    ...base,
    type: "company",
    legalName: row.legalName,
    mainContactId: row.mainContactId,
  }
}

function listWhere(workspaceId: string, f: ClientListQuery): SQL | undefined {
  const pattern = f.q ? `%${escapeLike(f.q)}%` : null
  return and(
    // The tenant boundary is ANDed OUTSIDE the user-supplied filter tree, so an `or` group can't widen it
    eq(client.workspaceId, workspaceId),
    f.archived === "active"
      ? isNull(client.archivedAt)
      : f.archived === "archived"
        ? isNotNull(client.archivedAt)
        : undefined,
    pattern
      ? or(ilike(client.name, pattern), ilike(person.email, pattern))
      : undefined,
    f.filter ? compileFilter(f.filter, filterColumns) : undefined
  )
}

export function createClientRepo(db: Executor) {
  const scoped = (workspaceId: string, id: string) =>
    and(eq(client.workspaceId, workspaceId), eq(client.id, id))

  return {
    async findById(workspaceId: string, id: string): Promise<Client | null> {
      const [row] = await selectDetail(db)
        .where(scoped(workspaceId, id))
        .limit(1)
      return row ? toClient(row) : null
    },

    async list(
      workspaceId: string,
      f: ClientListQuery
    ): Promise<{ items: ClientListItem[]; total: number }> {
      const where = listWhere(workspaceId, f)
      const expr = sortExpressions[f.sort.key]

      const [items, [totals]] = await Promise.all([
        db
          .select({
            id: client.id,
            type: client.type,
            name: client.name,
            archivedAt: client.archivedAt,
            createdAt: client.createdAt,
            email: person.email,
            phone: person.phone,
          })
          .from(client)
          .leftJoin(clientIndividual, individualOn)
          .leftJoin(person, personOn)
          .where(where)
          // NULLS LAST in both directions, then id: a total order, so pages never overlap or skip rows
          .orderBy(
            sql`${expr} ${sql.raw(f.sort.dir)} NULLS LAST`,
            asc(client.id)
          ) // dir is a validated enum
          .limit(f.limit)
          .offset(f.offset),
        db
          .select({ total: count() })
          .from(client)
          .leftJoin(clientIndividual, individualOn)
          .leftJoin(person, personOn)
          .where(where),
      ])
      return { items, total: totals?.total ?? 0 }
    },

    /** The link is unique across archived rows too: an archived individual client still holds its person. */
    async findIndividualByPerson(workspaceId: string, personId: string) {
      const [row] = await db
        .select({
          clientId: clientIndividual.clientId,
          archivedAt: client.archivedAt,
        })
        .from(clientIndividual)
        .innerJoin(
          client,
          and(
            eq(client.id, clientIndividual.clientId),
            eq(client.workspaceId, clientIndividual.workspaceId)
          )
        )
        .where(
          and(
            eq(clientIndividual.workspaceId, workspaceId),
            eq(clientIndividual.personId, personId)
          )
        )
        .limit(1)
      return row ?? null
    },

    async insertBase(
      workspaceId: string,
      values: NewClientBase
    ): Promise<string> {
      const [row] = await db
        .insert(client)
        .values({ ...values, workspaceId })
        .returning({ id: client.id })
      if (!row) throw new Error("Client insert returned no row")
      return row.id
    },

    async insertIndividual(
      workspaceId: string,
      clientId: string,
      personId: string
    ): Promise<void> {
      await db
        .insert(clientIndividual)
        .values({ clientId, workspaceId, personId }) // type defaults to 'individual'
    },

    async insertCompany(
      workspaceId: string,
      clientId: string,
      legalName: string | null
    ): Promise<void> {
      await db
        .insert(clientCompany)
        .values({ clientId, workspaceId, legalName }) // type defaults to 'company'
    },

    /** Always bumps updatedAt, even when only the company detail changed. */
    async updateBase(
      workspaceId: string,
      id: string,
      changes: ClientBasePatch
    ): Promise<boolean> {
      const rows = await db
        .update(client)
        .set({ ...changes, updatedAt: new Date() })
        .where(scoped(workspaceId, id))
        .returning({ id: client.id })
      return rows.length > 0
    },

    async updateCompany(
      workspaceId: string,
      clientId: string,
      changes: { legalName?: string | null }
    ): Promise<boolean> {
      if (Object.keys(changes).length === 0) return true
      const rows = await db
        .update(clientCompany)
        .set(changes)
        .where(
          and(
            eq(clientCompany.workspaceId, workspaceId),
            eq(clientCompany.clientId, clientId)
          )
        )
        .returning({ id: clientCompany.clientId })
      return rows.length > 0
    },

    /** An individual client's name IS its person's display name. Called by the person service, same transaction. */
    async syncIndividualName(
      workspaceId: string,
      personId: string,
      name: string
    ): Promise<void> {
      await db
        .update(client)
        .set({ name, updatedAt: new Date() })
        .where(
          and(
            eq(client.workspaceId, workspaceId),
            eq(client.type, "individual"),
            inArray(
              client.id,
              db
                .select({ id: clientIndividual.clientId })
                .from(clientIndividual)
                .where(
                  and(
                    eq(clientIndividual.workspaceId, workspaceId),
                    eq(clientIndividual.personId, personId)
                  )
                )
            )
          )
        )
    },

    async setArchived(
      workspaceId: string,
      id: string,
      archivedAt: Date | null
    ): Promise<boolean> {
      const rows = await db
        .update(client)
        .set({ archivedAt, updatedAt: new Date() })
        .where(scoped(workspaceId, id))
        .returning({ id: client.id })
      return rows.length > 0
    },

    /** Row lock on the company. Only meaningful inside a transaction. */
    async lockCompany(
      workspaceId: string,
      clientId: string
    ): Promise<{ mainContactId: string | null } | null> {
      const [row] = await db
        .select({ mainContactId: clientCompany.mainContactId })
        .from(clientCompany)
        .where(
          and(
            eq(clientCompany.workspaceId, workspaceId),
            eq(clientCompany.clientId, clientId)
          )
        )
        .for("update")
      return row ?? null // null = not a company client
    },

    /** The single source of truth for "who is the main contact". */
    async setMainContact(
      workspaceId: string,
      clientId: string,
      contactId: string | null
    ): Promise<void> {
      await db
        .update(clientCompany)
        .set({ mainContactId: contactId })
        .where(
          and(
            eq(clientCompany.workspaceId, workspaceId),
            eq(clientCompany.clientId, clientId)
          )
        )
    },
  }
}

export type ClientRepo = ReturnType<typeof createClientRepo>
