import z from "zod"
import { formOptions, revalidateLogic } from "@tanstack/react-form"
import type { OnboardingParams } from "./search-params"
import {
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

export const wizardSchema = z.object({
  stage: stageNullableSchema,
  goals: goalsSchema,
  model: modelSchema,
  industry: industryNullableSchema,
  details: createWorkspaceWithOrgNameSchema,
})

export type WizardValues = z.infer<typeof wizardSchema>

const defaults: WizardValues = {
  stage: { businessStage: null },
  goals: { goals: [] },
  model: { deliveryModel: [] },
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
    model: { deliveryModel: answers.model ?? defaults.model.deliveryModel },
    industry: { industry: answers.industry ?? defaults.industry.industry },
  }
}
