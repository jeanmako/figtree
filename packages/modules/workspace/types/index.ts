import {
  businessStageEnum,
  onboardingGoalEnum,
  deliveryModelEnum,
  workspaceStatusEnum,
} from "@figtree/db/schemas"

export const BusinessStage = businessStageEnum.enumValues
export type Stage = (typeof BusinessStage)[number]
export const OnboardingGoal = onboardingGoalEnum.enumValues
export type Goal = (typeof OnboardingGoal)[number]
export const DeliveryModel = deliveryModelEnum.enumValues
export type Model = (typeof DeliveryModel)[number]
export const WorkspaceStatus = workspaceStatusEnum.enumValues
