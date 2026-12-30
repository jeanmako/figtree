import { and, asc, eq, ilike, or, sql } from "drizzle-orm"
import { person } from "@figtree/db/schemas"
import type { Executor } from "@figtree/db"
import { escapeLike } from "../../shared/sql"
import type {
  PersonRecord,
  PersonSummary,
  NewPersonInput,
  PersonPatch,
} from "../types"
import { formatPersonName } from "../helper"

const summaryColumns = {
  id: person.id,
  firstName: person.firstName,
  lastName: person.lastName,
  email: person.email,
  phone: person.phone,
  locale: person.locale,
}

export const toPersonSummary = (row: PersonRecord): PersonSummary => ({
  ...row,
  displayName: formatPersonName(row),
})

export function createPersonRepo(db: Executor) {
  const scoped = (workspaceId: string, id: string) =>
    and(eq(person.workspaceId, workspaceId), eq(person.id, id))

  const find = async (
    workspaceId: string,
    id: string
  ): Promise<PersonSummary | null> => {
    const [row] = await db
      .select(summaryColumns)
      .from(person)
      .where(scoped(workspaceId, id))
      .limit(1)
    return row ? toPersonSummary(row) : null
  }

  const findByEmail = async (
    workspaceId: string,
    email: string
  ): Promise<PersonSummary | null> => {
    const [row] = await db
      .select(summaryColumns)
      .from(person)
      .where(and(eq(person.workspaceId, workspaceId), eq(person.email, email)))
      .limit(1)
    return row ? toPersonSummary(row) : null
  }

  const search = async (
    workspaceId: string,
    q: string,
    limit: number
  ): Promise<PersonSummary[]> => {
    const pattern = `%${escapeLike(q)}%`
    const rows = await db
      .select(summaryColumns)
      .from(person)
      .where(
        and(
          eq(person.workspaceId, workspaceId),
          or(
            ilike(person.firstName, pattern),
            ilike(person.lastName, pattern),
            ilike(person.email, pattern)
          )
        )
      )
      .orderBy(asc(person.firstName), asc(person.id))
      .limit(limit)

    return rows.map(toPersonSummary)
  }

  /**
   * null = the email is already taken in this workspace. ON CONFLICT DO NOTHING instead of
   * catching the unique violation: a violation would abort the whole transaction, and the
   * caller could no longer read the winner.
   */
  const insert = async (
    workspaceId: string,
    values: NewPersonInput
  ): Promise<PersonSummary | null> => {
    const [row] = await db
      .insert(person)
      .values({
        workspaceId,
        firstName: values.firstName,
        lastName: values.lastName, // undefined = omitted = NULL
        email: values.email,
        phone: values.phone,
        locale: values.locale,
      })
      .onConflictDoNothing({
        target: [person.workspaceId, person.email],
        where: sql`${person.email} IS NOT NULL`,
      })
      .returning(summaryColumns)
    return row ? toPersonSummary(row) : null
  }

  const update = async (
    workspaceId: string,
    id: string,
    changes: PersonPatch
  ): Promise<PersonSummary | null> => {
    const [row] = await db
      .update(person)
      .set({ ...changes, updatedAt: new Date() })
      .where(scoped(workspaceId, id))
      .returning(summaryColumns)
    return row ? toPersonSummary(row) : null
  }

  return {
    find,
    findByEmail,
    search,
    insert,
    update,
  }
}
