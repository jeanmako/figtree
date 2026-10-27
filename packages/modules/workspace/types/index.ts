import {
  businessStageEnum,
  onboardingGoalEnum,
  engagementModelEnum,
  workspaceStatusEnum,
  industryEnum,
} from "@figtree/db/schemas"

export const BusinessStage = businessStageEnum.enumValues
export type Stage = (typeof BusinessStage)[number]
export const OnboardingGoal = onboardingGoalEnum.enumValues
export type Goal = (typeof OnboardingGoal)[number]
export const DeliveryModel = engagementModelEnum.enumValues
export type Model = (typeof DeliveryModel)[number]
export const WorkspaceStatus = workspaceStatusEnum.enumValues
export const WorkspaceIndustry = industryEnum.enumValues
export type Industry = (typeof WorkspaceIndustry)[number]
