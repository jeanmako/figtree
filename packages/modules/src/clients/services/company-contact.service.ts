import { FigtreeApiError } from "@figtree/lib/errors"
import type { Database } from "@figtree/db"
import { createRepos } from "../../repos"
import type { WorkspaceActor } from "../../shared/types"
import {
  clientNotFound,
  contactNotFound,
  loadFailed,
  personNotFound,
  unprocessable,
} from "../errors"
import type {
  CompanyContactAddInput,
  CompanyContactView,
  CompanyContactPatch,
  CompanyContactsListInput,
} from "../types"
import type { PersonService } from "./person.service"

type Deps = { db: Database; person: Pick<PersonService, "createInTx"> }
type Repos = ReturnType<typeof createRepos>

export function createCompanyContactService({ db, person }: Deps) {
  /**
   * Every mutation starts here: lock the company row, THEN read state. Reading first would let two
   * requests decide on stale data (for example "set X as main" racing with "archive X").
   */
  async function lockCompany(
    repos: Repos,
    workspaceId: string,
    clientId: string
  ) {
    const locked = await repos.clients.lockCompany(workspaceId, clientId)
    if (!locked) {
      const exists = await repos.clients.findById(workspaceId, clientId)
      if (!exists) throw clientNotFound()
      throw unprocessable("Only company clients have contacts")
    }
    const parent = await repos.clients.findById(workspaceId, clientId)
    if (parent?.archivedAt)
      throw unprocessable(
        "Archived clients can't be edited. Unarchive it first."
      )
    return locked // { mainContactId }
  }

  const view = async (
    repos: Repos,
    workspaceId: string,
    clientId: string,
    id: string
  ): Promise<CompanyContactView> => {
    const [row] = await repos.companyContacts.list(workspaceId, clientId, {
      archived: "all",
      onlyId: id,
    })
    if (!row) throw loadFailed("contact")
    return row
  }

  return {
    async list(
      actor: WorkspaceActor,
      input: CompanyContactsListInput
    ): Promise<CompanyContactView[]> {
      const repos = createRepos(db)
      const parent = await repos.clients.findById(
        actor.workspaceId,
        input.clientId
      )
      if (!parent) throw clientNotFound()
      if (parent.type !== "company")
        throw unprocessable("Only company clients have contacts")
      return repos.companyContacts.list(actor.workspaceId, input.clientId, {
        archived: input.archived,
      })
    },

    async add(
      actor: WorkspaceActor,
      input: CompanyContactAddInput
    ): Promise<CompanyContactView> {
      // TODO: Add permission: requirePermission(actor, { client: ["update"] })
      const ws = actor.workspaceId

      return db.transaction(async (tx) => {
        const repos = createRepos(tx)
        await lockCompany(repos, ws, input.clientId)

        let linked
        if (input.person.mode === "link") {
          linked = await repos.people.find(ws, input.person.personId)
          if (!linked) throw personNotFound()
        } else {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { mode: _mode, ...newPerson } = input.person
          linked = await person.createInTx(actor, newPerson, tx)
        }

        // One active membership per person. An archived one is REUSED, so earlier references to its id
        // (approvals, participants) keep pointing at the same contact.
        const existing = await repos.companyContacts.findByPerson(
          ws,
          input.clientId,
          linked.id
        )
        if (existing && !existing.archivedAt) {
          throw new FigtreeApiError({
            code: "conflict",
            message: "This person is already a contact of this company",
            details: { reason: "already_contact", contactId: existing.id },
          })
        }

        const activeBefore = await repos.companyContacts.countActive(
          ws,
          input.clientId
        )

        let contactId: string
        if (existing) {
          await repos.companyContacts.update(ws, existing.id, {
            archivedAt: null,
            title: input.title ?? existing.title,
          })
          contactId = existing.id
        } else {
          contactId = await repos.companyContacts.insert(ws, {
            clientId: input.clientId,
            personId: linked.id,
            title: input.title ?? null,
          })
        }

        // An explicit choice wins. Otherwise the first active contact becomes the default recipient.
        const wantsMain = input.isMainContact ?? activeBefore === 0
        if (wantsMain)
          await repos.clients.setMainContact(ws, input.clientId, contactId)

        return view(repos, ws, input.clientId, contactId)
      })
    },

    async update(
      actor: WorkspaceActor,
      id: string,
      patch: CompanyContactPatch
    ): Promise<CompanyContactView> {
      // TODO: Add permission: requirePermission(actor, { client: ["update"] })
      const ws = actor.workspaceId

      return db.transaction(async (tx) => {
        const repos = createRepos(tx)

        const found = await repos.companyContacts.find(ws, id)
        if (!found) throw contactNotFound()

        const { mainContactId } = await lockCompany(repos, ws, found.clientId)
        const contact = await repos.companyContacts.find(ws, id) // re-read AFTER the lock
        if (!contact) throw contactNotFound()
        if (contact.archivedAt)
          throw unprocessable("Archived contacts can't be edited")

        if (patch.title !== undefined)
          await repos.companyContacts.update(ws, id, { title: patch.title })

        // isMainContact is an INSTRUCTION. It moves the company's pointer, one atomic column
        if (patch.isMainContact === true && mainContactId !== id) {
          await repos.clients.setMainContact(ws, found.clientId, id)
        }
        if (patch.isMainContact === false && mainContactId === id) {
          await repos.clients.setMainContact(ws, found.clientId, null)
        }

        return view(repos, ws, found.clientId, id)
      })
    },

    async archive(
      actor: WorkspaceActor,
      id: string
    ): Promise<CompanyContactView> {
      // TODO: Add permission: requirePermission(actor, { client: ["update"] })
      const ws = actor.workspaceId

      return db.transaction(async (tx) => {
        const repos = createRepos(tx)

        const found = await repos.companyContacts.find(ws, id)
        if (!found) throw contactNotFound()

        const { mainContactId } = await lockCompany(repos, ws, found.clientId)
        const contact = await repos.companyContacts.find(ws, id)
        if (!contact) throw contactNotFound()
        if (contact.archivedAt) return view(repos, ws, found.clientId, id) // idempotent

        await repos.companyContacts.update(ws, id, { archivedAt: new Date() })
        // A main contact is never archived: the pointer clears in the same transaction
        if (mainContactId === id)
          await repos.clients.setMainContact(ws, found.clientId, null)

        return view(repos, ws, found.clientId, id)
      })
    },
  }
}

export type CompanyContactService = ReturnType<
  typeof createCompanyContactService
>
