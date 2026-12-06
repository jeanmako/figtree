import {
  workspace,
  organization,
  businessEntity,
  WorkspaceCreateInput,
  member,
} from "@figtree/db/schemas"
import { Executor } from "@figtree/db"
import {
  Workspace,
  WorkspaceCreateOutput,
  UpdateWorkspaceInput,
} from "../types"
import { createWorkspaceOutputSchema } from "../validators/outputs"
import { and, eq } from "drizzle-orm"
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
        workspaceId: workspace.id,
        workspaceStatus: workspace.status,
      })
      .from(organization)
      .innerJoin(workspace, eq(workspace.id, organization.id))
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

  /** Row lock: serializes concurrent renames of one workspace. Only meaningful inside a tx. */
  const lockById = async (id: string): Promise<void> => {
    await db
      .select({ id: workspace.id })
      .from(workspace)
      .where(eq(workspace.id, id))
      .for("update")
  }

  return {
    insert,
    update,
    findById,
    findGeneralSettings,
    findMemberBySlug,
    resolveSlugById,
    lockById,
  }
}

export type WorkspaceRepo = ReturnType<typeof createWorkspaceRepo>
