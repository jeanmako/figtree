import { z } from "zod"

import {
  BusinessStage,
  DeliveryModel,
  OnboardingGoal,
  WorkspaceIndustry,
} from "../types"
import { countryCodes } from "@figtree/utils/constants/countries"

export const createWorkspaceWithOrgNameSchema = z.object({
  name: z.string().nonempty({ error: "The name is required" }),
  countryCode: z.enum(countryCodes, { error: "Please select a country" }),
})

export const stageSchema = z.object({
  businessStage: z.enum(BusinessStage, { error: "Please select an option" }),
})

export const goalsSchema = z.object({
  goals: z.array(z.enum(OnboardingGoal)).min(1, "Select at least one goal"),
})

export const modelSchema = z.object({
  deliveryModel: z
    .array(z.enum(DeliveryModel))
    .min(1, "Select at least one engagement model"),
})

export const industrySchema = z.object({
  industry: z.enum(WorkspaceIndustry, {
    error: "Please select an industry",
  }),
})
