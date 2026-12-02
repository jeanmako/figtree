import { Database } from "@figtree/db"
import { Actor, AuthApi, WorkspaceActor } from "../../shared/types"
import { isSlugTakenError, mapAuthError } from "../../shared/errors"
import { createRepos, Repos } from "../../repos"
import { MIN_SLUG_LENGTH, RESERVED_SLUGS } from "@figtree/lib/slugs"
import { randomSlug, slugFromName } from "../../shared/slug"
import { FigtreeApiError } from "@figtree/lib/errors"
import { ChangeSlugInput, PublicWorkspace } from "../types"
import { toPublicWorkspace } from "../../mappers/workspace"

type WorkspaceSlugServiceDeps = {
  db: Database
  auth: AuthApi<"updateOrganization" | "checkOrganizationSlug">
}

const MAX_RANDOM_SLUG_ATTEMPTS = 5

export function createWorkspaceSlugService({
  db,
  auth,
}: WorkspaceSlugServiceDeps) {
  async function isFreeInAuth(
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
  async function isFree(
    repo: Repos["slug"],
    headers: Headers,
    slug: string,
    ownWorkspaceId?: string
  ): Promise<boolean> {
    if (RESERVED_SLUGS.has(slug)) return false
    if (await repo.isSlugHeldByOther(slug, ownWorkspaceId)) return false
    return isFreeInAuth(headers, slug)
  }

  async function checkAvailability(
    actor: WorkspaceActor,
    slug: string
  ): Promise<boolean> {
    const repos = createRepos(db)
    /** Better Auth reports a slug as taken if it's already the workspace's current slug.
     * But we want to report it as available, so we check our own workspace first.
     */
    if ((await repos.workspace.resolveSlugById(actor.workspaceId)) === slug) {
      return true
    }
    return isFree(repos.slug, actor.headers, slug, actor.workspaceId)
  }

  async function generate(actor: Actor, name: string): Promise<string> {
    const repo = createRepos(db).slug
    const fromName = slugFromName(name)

    // Too-short names ("Jo") fall through to random: the change form wouldn't accept them either
    if (
      fromName.length >= MIN_SLUG_LENGTH &&
      (await isFree(repo, actor.headers, fromName))
    ) {
      return fromName
    }
    for (let attempt = 0; attempt < MAX_RANDOM_SLUG_ATTEMPTS; attempt++) {
      const candidate = randomSlug()
      if (await isFree(repo, actor.headers, candidate)) return candidate
    }
    throw new FigtreeApiError({
      code: "conflict",
      message: "Couldn't find a free workspace URL, try again",
    })
  }

  async function change(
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

      if (!(await isFree(repos.slug, actor.headers, next, actor.workspaceId))) {
        throw new FigtreeApiError({
          code: "conflict",
          message: "That workspace URL isn't available",
        })
      }

      // 1. Our side first
      await repos.slug.releaseSlug(actor.workspaceId, next) // reclaiming its own old slug
      await repos.slug.retireSlug(actor.workspaceId, current.slug) // rule 2: old slug redirects
      await repos.slug.rewriteDefaultSlug(current.slug, next) // rule 1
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
  async function resolveRenamed(
    actor: Actor,
    slug: string
  ): Promise<{ slug: string } | null> {
    const current = await createRepos(db).slug.resolveRenamedSlug(
      slug,
      actor.userId
    )
    return current ? { slug: current } : null
  }

  return {
    checkAvailability,
    generate,
    change,
    resolveRenamed,
  }
}

export type WorkspaceSlugService = ReturnType<typeof createWorkspaceSlugService>
