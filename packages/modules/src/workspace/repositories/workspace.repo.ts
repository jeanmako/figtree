import {
  workspace,
  organization,
  WorkspaceCreateInput,
  user,
} from "@figtree/db/schemas"
import { Executor } from "@figtree/db"
import { Workspace, WorkspaceCreateOutput } from "../types"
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
  const findById = async (id: string): Promise<Workspace | null> => {
    const [row] = await db
      .select(columns)
      .from(workspace)
      .innerJoin(organization, eq(organization.id, workspace.id))
      .where(eq(workspace.id, id))
      .limit(1)
    return row ? toWorkspace(row) : null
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
    findById,
    setDefaultForUser,
  }
}

export type WorkspaceRepo = ReturnType<typeof createWorkspaceRepo>
