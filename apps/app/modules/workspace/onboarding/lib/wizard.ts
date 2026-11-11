import z from "zod"
import { formOptions, revalidateLogic } from "@tanstack/react-form"
import type { OnboardingParams } from "./search-params"
import {
  createWorkspaceInputSchema,
  createWorkspaceWithOrgNameSchema,
  goalsSchema,
  modelSchema,
} from "@figtree/modules/workspace/validators"
import {
  WorkspaceIndustry,
  BusinessStage,
} from "@figtree/modules/workspace/types"

// Let the initial state of the form be null. Better UX in my opinion.

export const stageNullableSchema = z.object({
  businessStage: z.enum(BusinessStage).nullable(),
})
export const industryNullableSchema = z.object({
  industry: z.enum(WorkspaceIndustry).nullable(),
})

export const wizardSchema = z
  .object({
    stage: stageNullableSchema,
    goals: goalsSchema,
    model: modelSchema,
    industry: industryNullableSchema,
    details: createWorkspaceWithOrgNameSchema,
  })
  .transform((data) => ({
    name: data.details.name,
    workspace: {
      countryCode: data.details.countryCode,
      businessStage: data.stage.businessStage,
      goals: data.goals.goals,
      engagementModel: data.model.engagementModel,
      industry: data.industry.industry,
    },
  }))
  .pipe(createWorkspaceInputSchema)

export type WizardValues = z.input<typeof wizardSchema>

const defaults: WizardValues = {
  stage: { businessStage: null },
  goals: { goals: [] },
  model: { engagementModel: [] },
  industry: { industry: null },
  details: { name: "", countryCode: "US" },
}

export const wizardFormOpts = formOptions({
  defaultValues: defaults,
  validationLogic: revalidateLogic(),
  validators: { onDynamic: wizardSchema },
})

// URL answers → form values, so a refresh or deep link restores earlier steps
export function toWizardValues(answers: OnboardingParams): WizardValues {
  return {
    ...defaults,
    stage: { businessStage: answers.stage ?? defaults.stage.businessStage },
    goals: { goals: answers.goals ?? defaults.goals.goals },
    model: { engagementModel: answers.model ?? defaults.model.engagementModel },
    industry: { industry: answers.industry ?? defaults.industry.industry },
  }
}
