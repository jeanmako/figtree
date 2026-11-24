import {
  businessStageEnum,
  onboardingGoalEnum,
  engagementModelEnum,
  workspaceStatusEnum,
  industryEnum,
  WorkspaceUpdateInput,
} from "@figtree/db/schemas"
import z from "zod"
import { createWorkspaceOutputSchema } from "../validators/outputs"
import {
  changeCurrencyInputSchema,
  changeSlugInputSchema,
  updateWorkspaceProfileSchema,
  updateWorkspaceWithOrgSchema,
} from "../validators"

export const BusinessStage = businessStageEnum.enumValues
export type Stage = (typeof BusinessStage)[number]
export const OnboardingGoal = onboardingGoalEnum.enumValues
export type Goal = (typeof OnboardingGoal)[number]
export const EngagementModel = engagementModelEnum.enumValues
export type Model = (typeof EngagementModel)[number]
export const WorkspaceStatus = workspaceStatusEnum.enumValues
export const WorkspaceIndustry = industryEnum.enumValues
export type Industry = (typeof WorkspaceIndustry)[number]

export type WorkspaceCreateOutput = z.output<typeof createWorkspaceOutputSchema>

export type Workspace = {
  id: string
  name: string
  slug: string
  logo: string | null
  country: string
  accountOwnerId: string
  createdAt: Date
  updatedAt: Date
}

export type UpdateWorkspaceWithOrgInput = z.infer<
  typeof updateWorkspaceWithOrgSchema
>

export type UpdateWorkspaceProfileInput = z.infer<
  typeof updateWorkspaceProfileSchema
>

export type ChangeCurrencyInput = z.infer<typeof changeCurrencyInputSchema>

export type ChangeSlugInput = z.infer<typeof changeSlugInputSchema>

// Does not include fields that are handled by Better Auth

export type UpdateWorkspaceInput = Partial<
  Omit<WorkspaceUpdateInput, "archivedAt" | "status">
>
