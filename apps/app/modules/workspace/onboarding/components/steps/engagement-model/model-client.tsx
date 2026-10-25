"use client"

import { CheckboxCard } from "@figtree/ui/components/checkbox-card"
import { withForm } from "@figtree/ui/hooks/form-hook"
import { useOnboardingProgress } from "@/modules/workspace/onboarding/hooks/use-onboarding-progress"
import { MODEL_OPTIONS } from "@/modules/workspace/onboarding/lib/misc"
import { modelSchema } from "@figtree/modules/workspace/validators"
import { wizardFormOpts } from "@/modules/workspace/onboarding/lib/wizard"
import { OnboardingStepCard } from "../../step-card"

export const ModelClient = withForm({
  ...wizardFormOpts,
  render: function Render({ form }) {
    const { answerSubstep } = useOnboardingProgress()

    return (
      <OnboardingStepCard
        formId="model-step"
        title="How do you typically deliver your work?"
        description="Every business handles client work differently. This helps us understand the kinds of engagements you manage."
      >
        <form.FormGroup
          name="model"
          validators={{ onDynamic: modelSchema }}
          onGroupSubmit={async () => {
            await answerSubstep({
              model: form.getFieldValue("model.deliveryModel"),
            })
          }}
        >
          {(group) => (
            <form
              id="model-step"
              onSubmit={(e) => {
                e.preventDefault()
                e.stopPropagation()
                group.handleSubmit()
              }}
              className="mb-4 w-full space-y-4"
            >
              <form.AppField name="model.deliveryModel">
                {(field) => (
                  <field.CheckboxCardGroup>
                    {MODEL_OPTIONS.map((item) => (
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
