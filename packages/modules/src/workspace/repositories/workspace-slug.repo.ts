import {
  organization,
  workspaceSlugHistory,
  user,
  member,
} from "@figtree/db/schemas"
import { Executor } from "@figtree/db"
import { and, eq, isNull, ne } from "drizzle-orm"

export function createWorkspaceSlugRepo(db: Executor) {
  /**
   * Sets the user's default workspace only if they have none (their first workspace).
   * A direct write is fine here: defaultWorkspaceSlug is our own custom column, not
   * Better Auth-managed data, and writing it in the same transaction makes it atomic
   * with the workspace insert.
   */
  const setDefaultForUser = async (
    userId: string,
    slug: string
  ): Promise<void> => {
    await db
      .update(user)
      .set({ defaultWorkspaceSlug: slug })
      .where(and(eq(user.id, userId), isNull(user.defaultWorkspaceSlug)))
  }

  /** True when `slug` was retired by a DIFFERENT workspace (pass no id to block any retired slug). */
  const isSlugHeldByOther = async (
    slug: string,
    ownWorkspaceId?: string
  ): Promise<boolean> => {
    const [row] = await db
      .select({ slug: workspaceSlugHistory.slug })
      .from(workspaceSlugHistory)
      .where(
        and(
          eq(workspaceSlugHistory.slug, slug),
          ownWorkspaceId
            ? ne(workspaceSlugHistory.workspaceId, ownWorkspaceId)
            : undefined
        )
      )
      .limit(1)
    return Boolean(row)
  }

  const retireSlug = async (
    workspaceId: string,
    slug: string
  ): Promise<void> => {
    await db
      .insert(workspaceSlugHistory)
      .values({ slug, workspaceId })
      .onConflictDoNothing()
  }

  /** A workspace taking back its own old slug: it's current again, so it leaves the history. */
  const releaseSlug = async (
    workspaceId: string,
    slug: string
  ): Promise<void> => {
    await db
      .delete(workspaceSlugHistory)
      .where(
        and(
          eq(workspaceSlugHistory.slug, slug),
          eq(workspaceSlugHistory.workspaceId, workspaceId)
        )
      )
  }

  /** Decision rule 1: users' default follows the rename. Own custom column, so a direct write is fine. */
  const rewriteDefaultSlug = async (
    oldSlug: string,
    newSlug: string
  ): Promise<void> => {
    await db
      .update(user)
      .set({ defaultWorkspaceSlug: newSlug })
      .where(eq(user.defaultWorkspaceSlug, oldSlug))
  }

  /** Old slug → the workspace's CURRENT slug, only if `userId` is a member of that workspace. */
  const resolveRenamedSlug = async (
    oldSlug: string,
    userId: string
  ): Promise<string | null> => {
    const [row] = await db
      .select({ slug: organization.slug })
      .from(workspaceSlugHistory)
      .innerJoin(
        organization,
        eq(organization.id, workspaceSlugHistory.workspaceId)
      )
      .innerJoin(
        member,
        and(
          eq(member.organizationId, organization.id),
          eq(member.userId, userId)
        )
      )
      .where(eq(workspaceSlugHistory.slug, oldSlug))
      .limit(1)
    return row?.slug ?? null
  }

  return {
    setDefaultForUser,
    isSlugHeldByOther,
    resolveRenamedSlug,
    releaseSlug,
    retireSlug,
    rewriteDefaultSlug,
    // TODO: One method to add later: the 30-day rate limit
  }
}

export type WorkspaceSlugRepo = ReturnType<typeof createWorkspaceSlugRepo>
