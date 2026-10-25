import z from "zod"
import { formOptions, revalidateLogic } from "@tanstack/react-form"
import type { OnboardingParams } from "./search-params"
import {
  stageSchema,
  goalsSchema,
  modelSchema,
} from "@figtree/modules/workspace/validators"

export const wizardSchema = z.object({
  stage: stageSchema,
  goals: goalsSchema,
  model: modelSchema,
  // industry, model, details: add each group here as you build it
})

export type WizardValues = z.infer<typeof wizardSchema>

const defaults: WizardValues = {
  stage: { businessStage: "starting_new_business" },
  goals: { goals: [] },
  model: { deliveryModel: [] },
}

export const wizardFormOpts = formOptions({
  defaultValues: defaults,
  validationLogic: revalidateLogic(),
  validators: { onDynamic: wizardSchema },
})

// URL answers → form values, so a refresh or deep link restores earlier steps
export function toWizardValues(answers: OnboardingParams): WizardValues {
  return {
    stage: { businessStage: answers.stage ?? defaults.stage.businessStage },
    goals: { goals: answers.goals ?? defaults.goals.goals },
    model: { deliveryModel: answers.model ?? defaults.model.deliveryModel },
  }
}
