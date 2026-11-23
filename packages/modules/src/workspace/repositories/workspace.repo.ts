import {
  workspace,
  organization,
  WorkspaceCreateInput,
  user,
  member,
} from "@figtree/db/schemas"
import { Executor } from "@figtree/db"
import {
  Workspace,
  WorkspaceCreateOutput,
  UpdateWorkspaceInput,
} from "../types"
import { createWorkspaceOutputSchema } from "../validators/outputs"
import { and, eq, isNull } from "drizzle-orm"

const columns = {
  id: workspace.id,
  name: organization.name,
  slug: organization.slug,
  logo: organization.logo,
  country: workspace.countryCode,
  accountOwnerId: workspace.accountOwnerId,
  createdAt: workspace.createdAt,
  updatedAt: workspace.updatedAt,
}

type Row = Omit<Workspace, "slug"> & { slug: string | null }

function toWorkspace(row: Row): Workspace {
  if (!row.slug) throw new Error(`Organization ${row.id} has no slug`)
  return { ...row, slug: row.slug }
}

export function createWorkspaceRepo(db: Executor) {
  const insert = async (
    input: WorkspaceCreateInput
  ): Promise<WorkspaceCreateOutput | null> => {
    const [result] = await db.insert(workspace).values(input).returning()

    return createWorkspaceOutputSchema.parse(result)
  }

  const update = async (
    id: string,
    changes: UpdateWorkspaceInput
  ): Promise<void> => {
    await db
      .update(workspace)
      .set({ ...changes, updatedAt: new Date() })
      .where(eq(workspace.id, id))
  }

  const findById = async (id: string): Promise<Workspace | null> => {
    const [row] = await db
      .select(columns)
      .from(workspace)
      .innerJoin(organization, eq(organization.id, workspace.id))
      .where(eq(workspace.id, id))
      .limit(1)
    return row ? toWorkspace(row) : null
  }

  const findMemberBySlug = async (slug: string, userId: string) => {
    const [row] = await db
      .select({
        id: member.id,
        role: member.role,
        workspaceId: organization.id,
      })
      .from(organization)
      .innerJoin(
        member,
        and(
          eq(member.organizationId, organization.id),
          eq(member.userId, userId)
        )
      )
      .where(eq(organization.slug, slug))
      .limit(1)
    return row ?? null
  }

  const resolveSlugById = async (id: string): Promise<string | null> => {
    const [row] = await db
      .select({ slug: organization.slug })
      .from(organization)
      .where(eq(organization.id, id))
      .limit(1)
    return row?.slug ?? null
  }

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

  return {
    insert,
    update,
    findById,
    findMemberBySlug,
    resolveSlugById,
    setDefaultForUser,
  }
}

export type WorkspaceRepo = ReturnType<typeof createWorkspaceRepo>
