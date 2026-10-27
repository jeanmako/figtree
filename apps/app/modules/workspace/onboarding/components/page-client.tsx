"use client"

import { useAppForm } from "@figtree/ui/hooks/form-hook"
import { type ComponentProps, type ComponentType, useState } from "react"
import {
  GoalsClient,
  StageClient,
  ModelClient,
  IndustryClient,
  DetailsClient,
} from "@/modules/workspace/onboarding/components/steps"
import { useOnboardingProgress } from "@/modules/workspace/onboarding/hooks/use-onboarding-progress"
import type { WorkspaceSubstep } from "@/modules/workspace/onboarding/lib/substeps"
import {
  toWizardValues,
  wizardFormOpts,
} from "@/modules/workspace/onboarding/lib/wizard"

type StepProps = ComponentProps<typeof GoalsClient>

const SUBSTEPS: Record<WorkspaceSubstep, ComponentType<StepProps>> = {
  stage: StageClient,
  industry: IndustryClient,
  model: ModelClient,
  goals: GoalsClient,
  details: DetailsClient,
}

export function WorkspaceOnboarding() {
  const { substep, answers } = useOnboardingProgress()

  // Frozen at mount: later URL changes must not reset what the user typed
  const [initialValues] = useState(() => toWizardValues(answers))

  const form = useAppForm({
    ...wizardFormOpts,
    defaultValues: initialValues,
    onSubmit: async ({ value }) => {
      // The last group's onGroupSubmit calls form.handleSubmit(), landing here:
      // create the workspace from `value` plus the URL answers, then
      // router.replace(`/${workspace.slug}/welcome`)
    },
  })

  const Substep = SUBSTEPS[substep]
  return <Substep form={form} />
}
