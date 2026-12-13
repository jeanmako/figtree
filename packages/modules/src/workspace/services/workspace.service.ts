import type { Database } from "@figtree/db"
import { FigtreeApiError } from "@figtree/lib/errors"
import { createRepos } from "../../repos"
import type { Actor, AuthApi, Logger, WorkspaceActor } from "../../shared/types"
import type { CreateWorkspaceInput } from "../validators"
import { PublicWorkspace } from "../types"
import { isSlugTakenError, mapAuthError } from "../../shared/errors"
import { toPublicWorkspace } from "../../mappers/workspace"
import { WorkspaceSlugService } from "./workspace-slug.service"

type WorkspaceServiceDeps = {
  db: Database
  logger: Logger
  auth: AuthApi<
    | "createOrganization"
    | "deleteOrganization"
    | "checkOrganizationSlug"
    | "updateOrganization"
  >
  slugs: Pick<WorkspaceSlugService, "generate">
}

export function createWorkspaceService({
  db,
  auth,
  logger,
  slugs,
}: WorkspaceServiceDeps) {
  /**
   * Two systems are written, so this is NOT atomic: Better Auth owns the org and
   * the owner membership, we own the workspace row. Everything after the org exists
   * sits inside one try block, so ANY failure compensates by deleting the org.
   */
  async function create(
    actor: Actor,
    input: CreateWorkspaceInput
  ): Promise<PublicWorkspace> {
    const slug = await slugs.generate(actor, input.name)

    // 1. Better Auth creates the org AND the creator's membership (as `creatorRole`)
    const organization = await auth.api
      .createOrganization({
        body: {
          name: input.name,
          slug,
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
          /**
           * TODO: default currency should be based on the available currencies for the countryCode
           * using our updated countries registry. Now hardcoded to "USD"
           */
          currencyCode: "USD",
        })

        // Re-read so the result has the joined org fields (name, slug, logo).
        const created = await repos.workspace.findById(organization.id)
        if (!created) {
          throw new FigtreeApiError({
            code: "internal_server_error",
            message: "Failed to create workspace",
          })
        }

        await repos.slug.setDefaultForUser(actor.userId, created.slug)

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

  function getMembership(userId: string, slug: string) {
    return createRepos(db).workspace.findMemberBySlug(slug, userId)
  }
  function resolveWorkspaceSlug(workspaceId: string) {
    return createRepos(db).workspace.resolveSlugById(workspaceId)
  }

  return {
    create,
    getCurrent,
    getMembership,
    resolveWorkspaceSlug,
  }
}

export type WorkspaceService = ReturnType<typeof createWorkspaceService>
