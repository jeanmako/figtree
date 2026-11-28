import {
  workspace,
  organization,
  businessEntity,
  workspaceSlugHistory,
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
import { and, eq, isNull, ne } from "drizzle-orm"
import { maskedColumn } from "../../shared/masked"

const columns = {
  id: workspace.id,
  name: organization.name,
  slug: organization.slug,
  logo: organization.logo,
  accountOwnerId: workspace.accountOwnerId,
  description: workspace.description,
  status: workspace.status,
  industry: workspace.industry,
  email: workspace.email,
  contactEmail: workspace.contactEmail,
  phone: workspace.phone,
  website: workspace.website,
  address: workspace.address,
  currencyCode: workspace.currencyCode,
  countryCode: workspace.countryCode,
  timezone: workspace.timezone,
  fiscalYearStartMonth: workspace.fiscalYearStartMonth,
  businessStage: workspace.businessStage,
  goals: workspace.goals,
  engagementModel: workspace.engagementModel,
  setupRequired: workspace.setupRequired,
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

  const findGeneralSettings = async (workspaceId: string) => {
    const registration = maskedColumn(businessEntity.registrationNumber)
    const tax = maskedColumn(businessEntity.taxRegistrationNumber)

    const [row] = await db
      .select({
        // Better Auth organization
        name: organization.name,
        slug: organization.slug,
        logo: organization.logo,
        // workspace: an explicit list, never getTableColumns()
        accountOwnerId: workspace.accountOwnerId, // read for isAccountOwner in the service, never returned
        description: workspace.description,
        industry: workspace.industry,
        email: workspace.email,
        contactEmail: workspace.contactEmail,
        phone: workspace.phone,
        website: workspace.website,
        address: workspace.address,
        currencyCode: workspace.currencyCode,
        countryCode: workspace.countryCode,
        timezone: workspace.timezone,
        fiscalYearStartMonth: workspace.fiscalYearStartMonth,
        // primary legal entity. Flat keys on purpose: left-join nullability is predictable that way
        entityId: businessEntity.id,
        entityLegalName: businessEntity.legalName,
        entityBusinessType: businessEntity.businessType,
        entityAddress: businessEntity.address,
        entityRegistrationIsSet: registration.isSet,
        entityRegistrationHint: registration.hint,
        entityTaxIsSet: tax.isSet,
        entityTaxHint: tax.hint,
      })
      .from(workspace)
      .innerJoin(organization, eq(organization.id, workspace.id))
      .leftJoin(
        businessEntity,
        and(
          eq(businessEntity.workspaceId, workspace.id),
          eq(businessEntity.primary, true),
          eq(businessEntity.archived, false)
        )
      )
      .where(eq(workspace.id, workspaceId))
      .limit(1)

    return row ?? null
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

  /** Row lock: serializes concurrent renames of one workspace. Only meaningful inside a tx. */
  const lockById = async (id: string): Promise<void> => {
    await db
      .select({ id: workspace.id })
      .from(workspace)
      .where(eq(workspace.id, id))
      .for("update")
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
    insert,
    update,
    findById,
    findGeneralSettings,
    findMemberBySlug,
    resolveSlugById,
    setDefaultForUser,
    lockById,
    isSlugHeldByOther,
    resolveRenamedSlug,
    releaseSlug,
    retireSlug,
    rewriteDefaultSlug,
  }
}

export type WorkspaceRepo = ReturnType<typeof createWorkspaceRepo>
