import { z } from "zod"

import {
  BusinessStage,
  EngagementModel,
  OnboardingGoal,
  WorkspaceIndustry,
} from "../types"
import { countryCodes } from "@figtree/utils/constants/countries"
import { OrganizationUpdateSchema, WorkspaceUpdateSchema } from "@figtree/db"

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
  engagementModel: z
    .array(z.enum(EngagementModel))
    .min(1, "Select at least one engagement model"),
})
export const industrySchema = z.object({
  industry: z.enum(WorkspaceIndustry, {
    error: "Please select an industry",
  }),
})

export const createWorkspaceInputSchema = z.object({
  name: z.string().nonempty({ error: "The name is required" }),
  workspace: z.object({
    countryCode: z.enum(countryCodes, { error: "Please select a country" }),
    businessStage: z.enum(BusinessStage, { error: "Please select an option" }),
    goals: z.array(z.enum(OnboardingGoal)).min(1, "Select at least one goal"),
    engagementModel: z
      .array(z.enum(EngagementModel))
      .min(1, "Select at least one engagement model"),
    industry: z.enum(WorkspaceIndustry, {
      error: "Please select an industry",
    }),
  }),
})

export const workspaceUpdateProfileSchema = OrganizationUpdateSchema.pick({
  name: true,
  slug: true,
}).extend({
  website: z.url(),
})

export type CreateWorkspaceInput = z.infer<typeof createWorkspaceInputSchema>
