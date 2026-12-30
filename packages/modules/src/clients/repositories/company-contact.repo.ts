import { and, asc, count, desc, eq, isNotNull, isNull, sql } from "drizzle-orm"
import { clientCompany, companyContact, person } from "@figtree/db/schemas"
import type { Executor } from "@figtree/db"
import { formatPersonName } from "../helper"
import type {
  CompanyContact,
  CompanyContactView,
  NewCompanyContact,
} from "../types"

const rowColumns = {
  id: companyContact.id,
  clientId: companyContact.clientId,
  personId: companyContact.personId,
  title: companyContact.title,
  archivedAt: companyContact.archivedAt,
  createdAt: companyContact.createdAt,
}

/** Derived from the company's pointer. It is never stored on the contact. */
const isMain = sql<boolean>`coalesce(${clientCompany.mainContactId} = ${companyContact.id}, false)`

export function createCompanyContactRepo(db: Executor) {
  const scoped = (workspaceId: string, id: string) =>
    and(eq(companyContact.workspaceId, workspaceId), eq(companyContact.id, id))

  return {
    async find(
      workspaceId: string,
      id: string
    ): Promise<CompanyContact | null> {
      const [row] = await db
        .select(rowColumns)
        .from(companyContact)
        .where(scoped(workspaceId, id))
        .limit(1)
      return row ?? null
    },

    /** The active membership when there is one, otherwise the most recent archived one. */
    async findByPerson(
      workspaceId: string,
      clientId: string,
      personId: string
    ): Promise<CompanyContact | null> {
      const [row] = await db
        .select(rowColumns)
        .from(companyContact)
        .where(
          and(
            eq(companyContact.workspaceId, workspaceId),
            eq(companyContact.clientId, clientId),
            eq(companyContact.personId, personId)
          )
        )
        .orderBy(
          sql`${companyContact.archivedAt} IS NULL DESC`,
          desc(companyContact.createdAt)
        )
        .limit(1)
      return row ?? null
    },

    async countActive(workspaceId: string, clientId: string): Promise<number> {
      const [row] = await db
        .select({ n: count() })
        .from(companyContact)
        .where(
          and(
            eq(companyContact.workspaceId, workspaceId),
            eq(companyContact.clientId, clientId),
            isNull(companyContact.archivedAt)
          )
        )
      return row?.n ?? 0
    },

    async insert(workspaceId: string, v: NewCompanyContact): Promise<string> {
      const [row] = await db
        .insert(companyContact)
        .values({ ...v, workspaceId })
        .returning({ id: companyContact.id })
      if (!row) throw new Error("Contact insert returned no row")
      return row.id
    },

    async update(
      workspaceId: string,
      id: string,
      changes: Partial<Pick<CompanyContact, "title" | "archivedAt">>
    ): Promise<void> {
      await db
        .update(companyContact)
        .set({ ...changes, updatedAt: new Date() })
        .where(scoped(workspaceId, id))
    },

    /** The read model: contact + person + derived `isMainContact`. Bounded, so no paging. */
    async list(
      workspaceId: string,
      clientId: string,
      opts: { archived: "active" | "archived" | "all"; onlyId?: string }
    ): Promise<CompanyContactView[]> {
      const rows = await db
        .select({
          ...rowColumns,
          firstName: person.firstName,
          lastName: person.lastName,
          email: person.email,
          phone: person.phone,
          locale: person.locale,
          isMainContact: isMain,
        })
        .from(companyContact)
        .innerJoin(
          clientCompany,
          and(
            eq(clientCompany.clientId, companyContact.clientId),
            eq(clientCompany.workspaceId, companyContact.workspaceId)
          )
        )
        .innerJoin(
          person,
          and(
            eq(person.id, companyContact.personId),
            eq(person.workspaceId, companyContact.workspaceId)
          )
        )
        .where(
          and(
            eq(companyContact.workspaceId, workspaceId),
            eq(companyContact.clientId, clientId),
            opts.archived === "active"
              ? isNull(companyContact.archivedAt)
              : opts.archived === "archived"
                ? isNotNull(companyContact.archivedAt)
                : undefined,
            opts.onlyId ? eq(companyContact.id, opts.onlyId) : undefined
          )
        )
        .orderBy(
          sql`${companyContact.archivedAt} IS NULL DESC`,
          sql`${isMain} DESC`,
          asc(sql`lower(${person.firstName})`),
          asc(sql`lower(coalesce(${person.lastName}, ''))`),
          asc(companyContact.id)
        )
        .limit(200)

      return rows.map((r) => ({ ...r, displayName: formatPersonName(r) }))
    },
  }
}

export type CompanyContactRepo = ReturnType<typeof createCompanyContactRepo>
