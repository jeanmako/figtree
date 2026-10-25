"use client"

import { withForm } from "@figtree/ui/hooks/form-hook"
import { useOnboardingProgress } from "@/modules/workspace/onboarding/hooks/use-onboarding-progress"
import { STAGE_OPTIONS } from "@/modules/workspace/onboarding/lib/misc"
import { stageSchema } from "@figtree/modules/workspace/validators"
import { wizardFormOpts } from "@/modules/workspace/onboarding/lib/wizard"
import { OnboardingStepCard } from "../../step-card"

export const StageClient = withForm({
  ...wizardFormOpts,
  render: function Render({ form }) {
    const { answerSubstep } = useOnboardingProgress()

    return (
      <OnboardingStepCard
        formId="stage-step"
        title="Is this workspace for a new or existing business?"
        description="This helps us suggest the right onboarding"
      >
        <form.FormGroup
          name="stage"
          validators={{ onDynamic: stageSchema }}
          onGroupSubmit={async () => {
            await answerSubstep({
              stage: form.getFieldValue("stage.businessStage"),
            })
          }}
        >
          {(group) => (
            <form
              id="stage-step"
              onSubmit={(e) => {
                e.preventDefault()
                e.stopPropagation()
                group.handleSubmit()
              }}
              className="mb-4 w-full space-y-4"
            >
              <form.AppField name="stage.businessStage">
                {(field) => (
                  <field.ToggleGroupSelector
                    options={STAGE_OPTIONS}
                    size="lg"
                    variant="secondary"
                    className="grid grid-cols-2 gap-x-2 **:data-[slot=toggle]:justify-start"
                  />
                )}
              </form.AppField>
            </form>
          )}
        </form.FormGroup>
      </OnboardingStepCard>
    )
  },
})
