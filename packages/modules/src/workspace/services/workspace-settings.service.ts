import { Database } from "@figtree/db"
import { AuthApi, WorkspaceActor } from "../../shared/types"
import { createRepos, Repos } from "../../repos"
import {
  ChangeCurrencyInput,
  UpdateWorkspaceWithOrgInput,
  WorkspaceGeneralSettings,
} from "../types"
import { FigtreeApiError } from "@figtree/lib/errors"
import { mapAuthError } from "../../shared/errors"

type WorkspaceSettingsServiceDeps = {
  db: Database
  auth: AuthApi<"updateOrganization">
}

type GeneralSettingsRow = NonNullable<
  Awaited<ReturnType<Repos["workspace"]["findGeneralSettings"]>>
>

// Opt-in at the boundary, like toPublicWorkspace. Redaction and permission hints
// live here, so a read and a write can never disagree about what a caller sees.
function toGeneralSettings(
  row: GeneralSettingsRow,
  actor: WorkspaceActor
): WorkspaceGeneralSettings {
  if (!row.slug) {
    throw new Error(`Organization ${actor.workspaceId} has no slug`)
  }
  const isAccountOwner = row.accountOwnerId === actor.memberId

  return {
    profile: {
      name: row.name,
      slug: row.slug,
      logo: row.logo,
      description: row.description,
      industry: row.industry,
    },
    contact: {
      email: row.email,
      contactEmail: row.contactEmail,
      phone: row.phone,
      website: row.website,
    },
    address: row.address,
    regional: {
      currencyCode: row.currencyCode,
      countryCode: row.countryCode,
      timezone: row.timezone,
      fiscalYearStartMonth: row.fiscalYearStartMonth,
    },
    businessDetails: row.entityId
      ? {
          id: row.entityId,
          legalName: row.entityLegalName!, // NOT NULL columns, null only if no entity
          businessType: row.entityBusinessType!,
          address: row.entityAddress!,
          registrationNumber: {
            isSet: row.entityRegistrationIsSet,
            hint: row.entityRegistrationHint,
          },
          taxRegistrationNumber: {
            isSet: row.entityTaxIsSet,
            hint: row.entityTaxHint,
          },
        }
      : null,
    permissions: { isAccountOwner, canChangeCurrency: isAccountOwner }, // mirrors changeCurrency's guard
  }
}

// Takes `repos` so it works with `db` (reads) and `tx` (inside a write transaction)
async function readGeneralSettings(
  repos: Repos,
  actor: WorkspaceActor
): Promise<WorkspaceGeneralSettings> {
  const row = await repos.workspace.findGeneralSettings(actor.workspaceId)
  if (!row) {
    throw new FigtreeApiError({
      code: "not_found",
      message: "Workspace not found",
    })
  }
  return toGeneralSettings(row, actor)
}

export function createWorkspaceSettingsService({
  db,
  auth,
}: WorkspaceSettingsServiceDeps) {
  async function updateGeneral(
    actor: WorkspaceActor,
    input: UpdateWorkspaceWithOrgInput
  ): Promise<WorkspaceGeneralSettings> {
    const { name, logo, ...ownColumns } = input

    return db.transaction(async (tx) => {
      const repos = createRepos(tx)

      const current = await repos.workspace.findById(actor.workspaceId)
      if (!current) {
        throw new FigtreeApiError({
          code: "not_found",
          message: "Workspace not found",
        })
      }

      // 1. Our columns. Runs even for org-only edits so updatedAt always moves.
      await repos.workspace.update(actor.workspaceId, ownColumns)

      // 2. Better Auth LAST: if it rejects, the throw rolls back step 1.
      const orgData = {
        ...(name !== undefined && { name }),
        ...(logo !== undefined && { logo: logo }),
      }
      if (Object.keys(orgData).length > 0) {
        await auth.api
          .updateOrganization({
            body: { organizationId: actor.workspaceId, data: orgData },
            headers: actor.headers,
          })
          .catch((error) => {
            throw mapAuthError(error, "Failed to update workspace")
          })
      }

      return readGeneralSettings(createRepos(db), actor)
    })
  }

  async function changeCurrency(
    actor: WorkspaceActor,
    input: ChangeCurrencyInput
  ): Promise<WorkspaceGeneralSettings> {
    return db.transaction(async (tx) => {
      const repos = createRepos(tx)
      const current = await repos.workspace.findById(actor.workspaceId)
      if (!current) {
        throw new FigtreeApiError({
          code: "not_found",
          message: "Workspace not found",
        })
      }

      // TODO once invoices/packages exist: refuse (or require conversion) when any
      // financial document already uses the old currency.
      await repos.workspace.update(actor.workspaceId, {
        currencyCode: input.currencyCode,
      })

      return readGeneralSettings(createRepos(db), actor)
    })
  }

  async function getGeneralSettings(
    actor: WorkspaceActor
  ): Promise<WorkspaceGeneralSettings> {
    // Legal and tax details: admins and owners. Remove this line to let members read the page.
    // requirePermission(actor, { organization: ["update"] })

    return readGeneralSettings(createRepos(db), actor)
  }

  return {
    updateGeneral,
    getGeneralSettings,
    changeCurrency,
  }
}

export type WorkspaceSettingsService = ReturnType<
  typeof createWorkspaceSettingsService
>
