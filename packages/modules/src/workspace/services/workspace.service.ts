import type { Database } from "@figtree/db"
import { FigtreeApiError } from "@figtree/lib/errors"
import { APIError } from "better-auth/api"
import { createRepos, type Repos } from "../../repos"
import { MIN_SLUG_LENGTH, RESERVED_SLUGS } from "@figtree/lib/slugs"
import { randomSlug, slugFromName } from "../../shared/slug"
import type { Actor, AuthApi, Logger, WorkspaceActor } from "../../shared/types"
import type { CreateWorkspaceInput } from "../validators"
import {
  ChangeCurrencyInput,
  ChangeSlugInput,
  PublicWorkspace,
  Workspace,
  WorkspaceGeneralSettings,
} from "../types"
import { UpdateWorkspaceWithOrgInput } from "../types/index"

type WorkspaceServiceDeps = {
  db: Database
  logger: Logger
  auth: AuthApi<
    | "createOrganization"
    | "deleteOrganization"
    | "checkOrganizationSlug"
    | "updateOrganization"
  >
}

const MAX_RANDOM_SLUG_ATTEMPTS = 5

function mapAuthError(error: unknown, fallback: string): FigtreeApiError {
  if (error instanceof APIError) {
    switch (error.statusCode) {
      case 400:
        return new FigtreeApiError({
          code: "bad_request",
          message: "Invalid request",
          cause: error,
        })
      case 401:
        return new FigtreeApiError({
          code: "unauthorized",
          message: "Sign in required",
          cause: error,
        })
      case 403:
        return new FigtreeApiError({
          code: "forbidden",
          message: "You don't have permission to do this",
          cause: error,
        })
      case 404:
        return new FigtreeApiError({
          code: "not_found",
          message: "Workspace not found",
          cause: error,
        })
      case 409:
        return new FigtreeApiError({
          code: "conflict",
          message: "That workspace URL is taken, try again",
          cause: error,
        })
      case 429:
        return new FigtreeApiError({
          code: "rate_limit_exceeded",
          message: "Too many requests, try again shortly",
          cause: error,
        })
    }
  }
  return new FigtreeApiError({
    code: "internal_server_error",
    message: fallback,
    cause: error,
  })
}

// Opt-in at the boundary: a new column never reaches a client until we add it here.
function toPublicWorkspace(w: Workspace, memberId: string): PublicWorkspace {
  return {
    id: w.id,
    name: w.name,
    slug: w.slug,
    logo: w.logo,
    status: w.status,
    timezone: w.timezone,
    currencyCode: w.currencyCode,
    countryCode: w.countryCode,
    setupRequired: w.setupRequired,
    isAccountOwner: w.accountOwnerId === memberId,
  }
}

export function createWorkspaceService({
  db,
  auth,
  logger,
}: WorkspaceServiceDeps) {
  function isSlugTakenError(error: unknown): boolean {
    if (!(error instanceof APIError) || error.statusCode !== 400) return false
    const code = (error.body as { code?: string } | undefined)?.code
    // If this version sends a code, it must be the slug one; if it sends none, trust the 400
    return code === undefined || /SLUG/i.test(code)
  }

  async function isSlugAvailable(
    headers: Headers,
    slug: string
  ): Promise<boolean> {
    try {
      await auth.api.checkOrganizationSlug({ body: { slug }, headers })
      return true
    } catch (error) {
      if (isSlugTakenError(error)) return false
      throw mapAuthError(error, "Failed to create workspace")
    }
  }

  // Reserved word, retired by another workspace, or in use (Better Auth)?
  async function isSlugFree(
    repo: Repos["workspace"],
    headers: Headers,
    slug: string,
    ownWorkspaceId?: string
  ): Promise<boolean> {
    if (RESERVED_SLUGS.has(slug)) return false
    if (await repo.isSlugHeldByOther(slug, ownWorkspaceId)) return false
    return isSlugAvailable(headers, slug)
  }

  async function generateSlug(actor: Actor, name: string): Promise<string> {
    const repo = createRepos(db).workspace
    const fromName = slugFromName(name)

    // Too-short names ("Jo") fall through to random: the change form wouldn't accept them either
    if (
      fromName.length >= MIN_SLUG_LENGTH &&
      (await isSlugFree(repo, actor.headers, fromName))
    ) {
      return fromName
    }
    for (let attempt = 0; attempt < MAX_RANDOM_SLUG_ATTEMPTS; attempt++) {
      const candidate = randomSlug()
      if (await isSlugFree(repo, actor.headers, candidate)) return candidate
    }
    throw new FigtreeApiError({
      code: "conflict",
      message: "Couldn't find a free workspace URL, try again",
    })
  }

  /**
   * Two systems are written, so this is NOT atomic: Better Auth owns the org and
   * the owner membership, we own the workspace row. Everything after the org exists
   * sits inside one try block, so ANY failure compensates by deleting the org.
   */
  async function create(
    actor: Actor,
    input: CreateWorkspaceInput
  ): Promise<PublicWorkspace> {
    const slug = await generateSlug(actor, input.name)

    // 1. Better Auth creates the org AND the creator's membership (as `creatorRole`)
    const organization = await auth.api
      .createOrganization({
        body: {
          name: input.name,
          slug,
          logo: `https://api.dicebear.com/9.x/thumbs/svg?seed=${encodeURIComponent(slug)}`,
        },
        headers: actor.headers,
      })
      .catch((error) => {
        // Check-then-create is racy: someone can claim the slug in between. The name
        // is already validated, so a 400 here is almost certainly that race.
        if (isSlugTakenError(error)) {
          throw new FigtreeApiError({
            code: "conflict",
            message: "That workspace URL was just taken, please try again",
            cause: error,
          })
        }
        throw mapAuthError(error, "Failed to create workspace")
      })

    if (!organization?.id) {
      throw new FigtreeApiError({
        code: "internal_server_error",
        message: "Failed to create workspace",
      })
    }

    try {
      // accountOwnerId references member.id, not user.id. The membership already
      // exists, created by step 1, so we read its id from the response.
      const ownerMember = organization.members?.find(
        (m) => m?.userId === actor.userId
      )
      if (!ownerMember) {
        throw new FigtreeApiError({
          code: "internal_server_error",
          message: "Failed to create workspace",
        })
      }

      return await db.transaction(async (tx) => {
        const repos = createRepos(tx)

        await repos.workspace.insert({
          email: actor.email,
          contactEmail: actor.email,
          ...input.workspace,
          id: organization.id,
          accountOwnerId: ownerMember.id,
        })

        // Re-read so the result has the joined org fields (name, slug, logo).
        const created = await repos.workspace.findById(organization.id)
        if (!created) {
          throw new FigtreeApiError({
            code: "internal_server_error",
            message: "Failed to create workspace",
          })
        }

        await repos.workspace.setDefaultForUser(actor.userId, created.slug)

        return toPublicWorkspace(created, ownerMember.id)
      })
    } catch (cause) {
      await auth.api
        .deleteOrganization({
          body: { organizationId: organization.id },
          headers: actor.headers,
        })
        .catch((error) => {
          logger.error(
            { err: error, organizationId: organization.id },
            "Failed to clean up organization after workspace creation failure"
          )
        })

      if (cause instanceof FigtreeApiError) throw cause

      throw new FigtreeApiError({
        code: "internal_server_error",
        message: "Failed to create workspace",
        cause,
      })
    }
  }

  async function updateGeneral(
    actor: WorkspaceActor,
    input: UpdateWorkspaceWithOrgInput
  ): Promise<PublicWorkspace> {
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

      // Re-read through the join so the result carries Better Auth's new name/logo
      const updated = await repos.workspace.findById(actor.workspaceId)
      if (!updated) {
        throw new FigtreeApiError({
          code: "internal_server_error",
          message: "Failed to update workspace",
        })
      }
      return toPublicWorkspace(updated, actor.memberId)
    })
  }

  async function changeCurrency(
    actor: WorkspaceActor,
    input: ChangeCurrencyInput
  ): Promise<PublicWorkspace> {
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

      const updated = await repos.workspace.findById(actor.workspaceId)

      if (!updated) {
        throw new FigtreeApiError({
          code: "not_found",
          message: "Workspace not found",
        })
      }
      return toPublicWorkspace(updated, actor.memberId)
    })
  }

  async function changeSlug(
    actor: WorkspaceActor,
    input: ChangeSlugInput
  ): Promise<PublicWorkspace> {
    const next = input.slug

    return db.transaction(async (tx) => {
      const repos = createRepos(tx)

      // Two admins renaming at once must not both retire the same "old" slug:
      // lock the row, then read the slug as it is NOW.
      await repos.workspace.lockById(actor.workspaceId)
      const current = await repos.workspace.findById(actor.workspaceId)
      if (!current) {
        throw new FigtreeApiError({
          code: "not_found",
          message: "Workspace not found",
        })
      }
      if (current.slug === next) {
        return toPublicWorkspace(current, actor.memberId)
      }

      if (
        !(await isSlugFree(
          repos.workspace,
          actor.headers,
          next,
          actor.workspaceId
        ))
      ) {
        throw new FigtreeApiError({
          code: "conflict",
          message: "That workspace URL isn't available",
        })
      }

      // 1. Our side first
      await repos.workspace.releaseSlug(actor.workspaceId, next) // reclaiming its own old slug
      await repos.workspace.retireSlug(actor.workspaceId, current.slug) // rule 2: old slug redirects
      await repos.workspace.rewriteDefaultSlug(current.slug, next) // rule 1
      await repos.workspace.update(actor.workspaceId, {}) // bumps updatedAt

      // 2. Better Auth LAST: a rejection (permission, or losing a uniqueness race)
      //    throws and rolls back everything above.
      await auth.api
        .updateOrganization({
          body: { organizationId: actor.workspaceId, data: { slug: next } },
          headers: actor.headers,
        })
        .catch((error) => {
          if (isSlugTakenError(error)) {
            throw new FigtreeApiError({
              code: "conflict",
              message: "That workspace URL isn't available",
              cause: error,
            })
          }
          throw mapAuthError(error, "Failed to change workspace URL")
        })

      const updated = await repos.workspace.findById(actor.workspaceId)
      if (!updated) {
        throw new FigtreeApiError({
          code: "internal_server_error",
          message: "Failed to change workspace URL",
        })
      }
      return toPublicWorkspace(updated, actor.memberId)
    })
  }

  // Old slug → current slug, for the layout's redirect. Members of that workspace only.
  async function resolveRenamedSlug(
    actor: Actor,
    slug: string
  ): Promise<{ slug: string } | null> {
    const current = await createRepos(db).workspace.resolveRenamedSlug(
      slug,
      actor.userId
    )
    return current ? { slug: current } : null
  }

  async function getCurrent(actor: WorkspaceActor): Promise<PublicWorkspace> {
    // Any member may read. Tenancy is already proven by the WorkspaceActor type.
    const found = await createRepos(db).workspace.findById(actor.workspaceId)
    if (!found) {
      throw new FigtreeApiError({
        code: "not_found",
        message: "Workspace not found",
      })
    }
    return toPublicWorkspace(found, actor.memberId)
  }
  async function getGeneralSettings(
    actor: WorkspaceActor
  ): Promise<WorkspaceGeneralSettings> {
    // Legal and tax details: admins and owners. Remove this line to let members read the page.
    // requirePermission(actor, { organization: ["update"] })

    const row = await createRepos(db).workspace.findGeneralSettings(
      actor.workspaceId
    )
    if (!row)
      throw new FigtreeApiError({
        code: "not_found",
        message: "Workspace not found",
      })
    if (!row.slug)
      throw new Error(`Organization ${actor.workspaceId} has no slug`)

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
            legalName: row.entityLegalName!, // NOT NULL columns, null only if no entity (handled above)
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
  function getMembership(userId: string, slug: string) {
    return createRepos(db).workspace.findMemberBySlug(slug, userId)
  }
  function resolveWorkspaceSlug(workspaceId: string) {
    return createRepos(db).workspace.resolveSlugById(workspaceId)
  }

  return {
    create,
    getCurrent,
    getGeneralSettings,
    getMembership,
    updateGeneral,
    changeCurrency,
    changeSlug,
    resolveWorkspaceSlug,
    resolveRenamedSlug,
  }
}

export type WorkspaceService = ReturnType<typeof createWorkspaceService>
