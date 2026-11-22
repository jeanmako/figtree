import {
  businessStageEnum,
  onboardingGoalEnum,
  engagementModelEnum,
  workspaceStatusEnum,
  industryEnum,
} from "@figtree/db/schemas"
import z from "zod"
import { createWorkspaceOutputSchema } from "../validators/outputs"
import { workspaceUpdateProfileSchema } from "../validators"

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

export type WorkspaceUpdateProfileInput = z.infer<
  typeof workspaceUpdateProfileSchema
>
