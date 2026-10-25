"use client"

import { clientEnv } from "@figtree/shared/env/client"
import { CheckboxCard } from "@figtree/ui/components/checkbox-card"
import { withForm } from "@figtree/ui/hooks/form-hook"
import { useOnboardingProgress } from "@/modules/workspace/onboarding/hooks/use-onboarding-progress"
import { GOAL_OPTIONS } from "@/modules/workspace/onboarding/lib/misc"
import { goalsSchema } from "@figtree/modules/workspace/validators"
import { wizardFormOpts } from "@/modules/workspace/onboarding/lib/wizard"
import { OnboardingStepCard } from "../../step-card"

export const GoalsClient = withForm({
  ...wizardFormOpts,
  render: function Render({ form }) {
    const { answerSubstep } = useOnboardingProgress()

    return (
      <OnboardingStepCard
        formId="goals-step"
        title={`What would you like ${clientEnv.NEXT_PUBLIC_APP_NAME} to help you with?`}
        description="Pick what's most important to you. We'll use your answers to better understand your needs. Select one or more."
      >
        <form.FormGroup
          name="goals"
          validators={{ onDynamic: goalsSchema }}
          // Forward: writes ?goals=a,b and the next sub-step derives from the URL
          onGroupSubmit={async () => {
            await answerSubstep({ goals: form.getFieldValue("goals.goals") })
          }}
        >
          {(group) => (
            <form
              id="goals-step"
              onSubmit={(e) => {
                e.preventDefault()
                e.stopPropagation()
                group.handleSubmit()
              }}
              className="mb-4 w-full space-y-4"
            >
              <form.AppField name="goals.goals">
                {(field) => (
                  <field.CheckboxCardGroup>
                    {GOAL_OPTIONS.map((item) => (
                      <CheckboxCard
                        key={item.value}
                        value={item.value}
                        title={item.title}
                        description={item.description}
                      />
                    ))}
                  </field.CheckboxCardGroup>
                )}
              </form.AppField>
            </form>
          )}
        </form.FormGroup>
      </OnboardingStepCard>
    )
  },
})
