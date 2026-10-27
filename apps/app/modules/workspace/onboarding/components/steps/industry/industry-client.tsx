"use client"

import { withForm } from "@figtree/ui/hooks/form-hook"
import { useOnboardingProgress } from "@/modules/workspace/onboarding/hooks/use-onboarding-progress"
import { industrySchema } from "@figtree/modules/workspace/validators"
import { wizardFormOpts } from "@/modules/workspace/onboarding/lib/wizard"
import { OnboardingStepCard } from "../../step-card"
import { RadioCard } from "@figtree/ui/components/radio-card"
import { INDUSTRY_OPTIONS } from "@/modules/workspace/onboarding/lib/misc"
import { clientEnv } from "@figtree/shared/env/client"

export const IndustryClient = withForm({
  ...wizardFormOpts,
  render: function Render({ form }) {
    const { answerSubstep } = useOnboardingProgress()

    return (
      <OnboardingStepCard
        formId="industry-step"
        title="What kind of business do you run?"
        description={`Choose the industry that best describes your business. This helps us tailor ${clientEnv.NEXT_PUBLIC_APP_NAME} to the kind of work you do.`}
      >
        <form.FormGroup
          name="industry"
          validators={{ onDynamic: industrySchema }}
          onGroupSubmit={async () => {
            await answerSubstep({
              industry: form.getFieldValue("industry.industry"),
            })
          }}
        >
          {(group) => (
            <form
              id="industry-step"
              onSubmit={(e) => {
                e.preventDefault()
                e.stopPropagation()
                group.handleSubmit()
              }}
              className="mb-4 w-full"
            >
              <form.AppField name="industry.industry">
                {(field) => (
                  <field.RadioCardGroup>
                    {INDUSTRY_OPTIONS.map((item) => (
                      <RadioCard
                        key={item.value}
                        value={item.value}
                        title={item.title}
                        description={item.description}
                      />
                    ))}
                  </field.RadioCardGroup>
                )}
              </form.AppField>
            </form>
          )}
        </form.FormGroup>
      </OnboardingStepCard>
    )
  },
})
