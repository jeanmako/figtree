import { z } from "zod"

import { BusinessStage, DeliveryModel, OnboardingGoal } from "../types"

export const stageSchema = z.object({
  businessStage: z.enum(BusinessStage),
})

export const goalsSchema = z.object({
  goals: z.array(z.enum(OnboardingGoal)).min(1, "Select at least one goal"),
})

export const modelSchema = z.object({
  deliveryModel: z
    .array(z.enum(DeliveryModel))
    .min(1, "Select at least one engagement model"),
})
