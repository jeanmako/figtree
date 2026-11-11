"use client"

import { withForm } from "@figtree/ui/hooks/form-hook"
import { createWorkspaceWithOrgNameSchema } from "@figtree/modules/workspace/validators"
import { wizardFormOpts } from "@/modules/workspace/onboarding/lib/wizard"
import { OnboardingStepCard } from "../../step-card"

export const DetailsClient = withForm({
  ...wizardFormOpts,
  render: function Render({ form }) {
    return (
      <form.Subscribe selector={(s) => s.isSubmitting}>
        {(isSubmitting) => (
          <OnboardingStepCard
            formId="details-step"
            title="Almost done! Let's set up your workspace"
            description="You can change this anytime"
            nextLabel={isSubmitting ? "Creating…" : "Create workspace"}
            disabled={isSubmitting}
          >
            <form.FormGroup
              name="details"
              validators={{ onDynamic: createWorkspaceWithOrgNameSchema }}
              onGroupSubmit={() => form.handleSubmit()}
            >
              {(group) => (
                <form
                  id="details-step"
                  onSubmit={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    group.handleSubmit()
                  }}
                  className="mb-4 w-full space-y-5"
                >
                  <form.AppField name="details.name">
                    {(field) => (
                      <field.Input size="lg" placeholder="Workspace name" />
                    )}
                  </form.AppField>
                  <form.AppField name="details.countryCode">
                    {(field) => <field.CountrySelector size="2xl" />}
                  </form.AppField>
                </form>
              )}
            </form.FormGroup>
          </OnboardingStepCard>
        )}
      </form.Subscribe>
    )
  },
})
