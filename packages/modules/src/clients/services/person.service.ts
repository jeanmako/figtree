import { FigtreeApiError } from "@figtree/lib/errors"
import type { Database, Transaction } from "@figtree/db"
import { createRepos } from "../../repos"
import { isUniqueViolation } from "../../shared/pg-errors"
import type { WorkspaceActor } from "../../shared/types"
import { emailTaken, personNotFound } from "../errors"
import type {
  NewPersonInput,
  PersonPatch,
  PersonSummary,
  PeopleSearchInput,
} from "../types"

export function createPersonService({ db }: { db: Database }) {
  return {
    async get(actor: WorkspaceActor, id: string): Promise<PersonSummary> {
      const found = await createRepos(db).people.find(actor.workspaceId, id)
      if (!found) throw personNotFound()
      return found
    },

    search(
      actor: WorkspaceActor,
      input: PeopleSearchInput
    ): Promise<PersonSummary[]> {
      return createRepos(db).people.search(
        actor.workspaceId,
        input.q,
        input.limit
      )
    },

    /**
     * Composable: runs inside the CALLER's transaction and is not exposed on any router.
     */
    async createInTx(
      actor: WorkspaceActor,
      input: NewPersonInput,
      tx: Transaction
    ): Promise<PersonSummary> {
      const people = createRepos(tx).people

      if (input.email) {
        const existing = await people.findByEmail(
          actor.workspaceId,
          input.email
        )
        if (existing) throw emailTaken(existing)
      }

      const created = await people.insert(actor.workspaceId, {
        firstName: input.firstName,
        lastName: input.lastName ?? null,
        email: input.email ?? null,
        phone: input.phone ?? null,
        locale: input.locale ?? null,
      })
      if (created) return created

      // Lost a race: another request committed this email between our check and our insert.
      // DO NOTHING left the transaction usable, so the winner can be read and returned.
      const winner = input.email
        ? await people.findByEmail(actor.workspaceId, input.email)
        : null
      if (winner) throw emailTaken(winner)
      throw new FigtreeApiError({
        code: "internal_server_error",
        message: "Failed to save person",
      })
    },

    /** The single owner of person edits AND of the individual client's name sync. */
    async update(
      actor: WorkspaceActor,
      id: string,
      patch: PersonPatch
    ): Promise<PersonSummary> {
      // TODO: Add the permission here.
      try {
        return await db.transaction(async (tx) => {
          const repos = createRepos(tx)

          const current = await repos.people.find(actor.workspaceId, id)
          if (!current) throw personNotFound()

          if (patch.email) {
            const holder = await repos.people.findByEmail(
              actor.workspaceId,
              patch.email
            )
            if (holder && holder.id !== id) throw emailTaken(holder)
          }

          const updated = await repos.people.update(
            actor.workspaceId,
            id,
            patch
          )
          if (!updated) throw personNotFound()

          // Compared on the DISPLAY name: a last name added or removed changes it too
          if (updated.displayName !== current.displayName) {
            await repos.clients.syncIndividualName(
              actor.workspaceId,
              id,
              updated.displayName
            )
          }
          return updated
        })
      } catch (error) {
        // The pre-check can lose a race. A unique violation aborts the transaction, so the winner
        // is read here, on a fresh connection, after the rollback.
        if (
          patch.email &&
          isUniqueViolation(error, "people_workspace_email_idx")
        ) {
          const holder = await createRepos(db).people.findByEmail(
            actor.workspaceId,
            patch.email
          )
          if (holder && holder.id !== id) throw emailTaken(holder)
        }
        throw error
      }
    },
  }
}

export type PersonService = ReturnType<typeof createPersonService>
