import { FigtreeApiError } from "@figtree/lib/errors"
import type { Database } from "@figtree/db"
import { createRepos, type Repos } from "../../repos"
import { isUniqueViolation } from "../../shared/pg-errors"
import type { WorkspaceActor } from "../../shared/types"
import {
  clientNotFound,
  loadFailed,
  personNotFound,
  unprocessable,
} from "../errors"
import type {
  Client,
  ClientPatch,
  CompanyClientCreateInput,
  IndividualClientCreateInput,
  ClientsListInput,
  ClientListItem,
} from "../types"
import type { PersonService } from "./person.service"
import { Page, toPage } from "../../shared/validators/list"

type Deps = { db: Database; person: Pick<PersonService, "createInTx"> } // a narrow port, not the whole service

export function createClientService({ db, person }: Deps) {
  const reread = async (
    repos: Repos,
    workspaceId: string,
    id: string
  ): Promise<Client> => {
    const found = await repos.clients.findById(workspaceId, id)
    if (!found) throw loadFailed("client")
    return found
  }

  return {
    // ── reads: any member ──
    async get(actor: WorkspaceActor, id: string): Promise<Client> {
      const found = await createRepos(db).clients.findById(
        actor.workspaceId,
        id
      )
      if (!found) throw clientNotFound()
      return found
    },

    async list(
      actor: WorkspaceActor,
      input: ClientsListInput
    ): Promise<Page<ClientListItem>> {
      const { items, total } = await createRepos(db).clients.list(
        actor.workspaceId,
        {
          q: input.q,
          archived: input.archived,
          sort: input.sort,
          filter: input.filter,
          limit: input.pageSize,
          offset: (input.page - 1) * input.pageSize,
        }
      )
      return toPage(items, total, input.page, input.pageSize)
    },
    async createIndividual(
      actor: WorkspaceActor,
      input: IndividualClientCreateInput
    ): Promise<Client> {
      // TODO: Add permission: requirePermission(actor, { client: ["create"] })

      try {
        return await db.transaction(async (tx) => {
          const repos = createRepos(tx)

          // 1. The person: an existing one, or a new one (the email-exists conflict is raised inside)
          let linked
          if (input.person.mode === "link") {
            linked = await repos.people.find(
              actor.workspaceId,
              input.person.personId
            )
            if (!linked) throw personNotFound()
          } else {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { mode: _mode, ...newPerson } = input.person
            linked = await person.createInTx(actor, newPerson, tx)
          }

          // 2. A person is the individual client at most once, archived or not
          const existing = await repos.clients.findIndividualByPerson(
            actor.workspaceId,
            linked.id
          )
          if (existing) {
            const archived = existing.archivedAt !== null
            throw new FigtreeApiError({
              code: "conflict",
              message: archived
                ? "This person is an archived client. Unarchive them instead."
                : "This person is already a client",
              details: {
                reason: "person_already_client",
                clientId: existing.clientId,
                archived,
              },
            })
          }

          // 3. Base row, then the subtype row
          const clientId = await repos.clients.insertBase(actor.workspaceId, {
            type: "individual",
            name: linked.displayName, // kept in sync by the person service from here on
            note: input.note ?? null,
            website: input.website ?? null,
            clientSince: input.clientSince ?? null,
            address: input.address ?? null,
            createdBy: actor.memberId,
          })
          await repos.clients.insertIndividual(
            actor.workspaceId,
            clientId,
            linked.id
          )

          return reread(repos, actor.workspaceId, clientId)
        })
      } catch (error) {
        // Two requests linking the same person at once: the unique index decides
        if (isUniqueViolation(error, "client_individuals_person_id_unique")) {
          throw new FigtreeApiError({
            code: "conflict",
            message: "This person is already a client",
            details: { reason: "person_already_client" },
            cause: error,
          })
        }
        throw error
      }
    },

    async createCompany(
      actor: WorkspaceActor,
      input: CompanyClientCreateInput
    ): Promise<Client> {
      // TODO: Add permission: requirePermission(actor, { client: ["create"] })

      return db.transaction(async (tx) => {
        const repos = createRepos(tx)
        const clientId = await repos.clients.insertBase(actor.workspaceId, {
          type: "company",
          name: input.name,
          note: input.note ?? null,
          website: input.website ?? null,
          clientSince: input.clientSince ?? null,
          address: input.address ?? null,
          createdBy: actor.memberId,
        })
        await repos.clients.insertCompany(
          actor.workspaceId,
          clientId,
          input.legalName ?? null
        )
        return reread(repos, actor.workspaceId, clientId)
      })
    },

    async update(
      actor: WorkspaceActor,
      id: string,
      patch: ClientPatch
    ): Promise<Client> {
      //TODO: Add permission: requirePermission(actor, { client: ["update"] })

      return db.transaction(async (tx) => {
        const repos = createRepos(tx)

        const current = await repos.clients.findById(actor.workspaceId, id)
        if (!current) throw clientNotFound()
        if (current.archivedAt)
          throw unprocessable(
            "Archived clients can't be edited. Unarchive it first."
          )

        const { legalName, ...base } = patch
        if (
          current.type === "individual" &&
          (base.name !== undefined || legalName !== undefined)
        ) {
          throw unprocessable(
            "An individual client's name comes from their person record. Edit the person instead."
          )
        }

        await repos.clients.updateBase(actor.workspaceId, id, base) // also bumps updatedAt
        if (legalName !== undefined) {
          await repos.clients.updateCompany(actor.workspaceId, id, {
            legalName,
          })
        }
        return reread(repos, actor.workspaceId, id)
      })
    },

    /** Idempotent. Later milestones add rules here (for example, active commitments block it). */
    async archive(actor: WorkspaceActor, id: string): Promise<Client> {
      // TODO: Add permission: requirePermission(actor, { client: ["archive"] })

      return db.transaction(async (tx) => {
        const repos = createRepos(tx)
        const current = await repos.clients.findById(actor.workspaceId, id)
        if (!current) throw clientNotFound()
        if (current.archivedAt) return current
        await repos.clients.setArchived(actor.workspaceId, id, new Date())
        return reread(repos, actor.workspaceId, id)
      })
    },

    async unarchive(actor: WorkspaceActor, id: string): Promise<Client> {
      // TODO: Add permission: requirePermission(actor, { client: ["archive"] })

      return db.transaction(async (tx) => {
        const repos = createRepos(tx)
        const current = await repos.clients.findById(actor.workspaceId, id)
        if (!current) throw clientNotFound()
        if (!current.archivedAt) return current
        await repos.clients.setArchived(actor.workspaceId, id, null)
        return reread(repos, actor.workspaceId, id)
      })
    },
  }
}

export type ClientService = ReturnType<typeof createClientService>
