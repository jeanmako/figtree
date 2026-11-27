import { Section } from "@figtree/ui/components/shared/section"
import { SelectItem } from "@figtree/ui/components/select"
import { withForm } from "@figtree/ui/hooks/form-hook"
import { generalFormOptions } from "../../form"
import { INDUSTRY_OPTIONS } from "@/modules/workspace/constants"

/**
 * TODO: So far, this section does not make sense. The information inside settings should earn their place
 * and since we do not have the full picture of Figtree yet, these fields have not earned their place in the settings page.
 * We should come back to this when there is a clear use for them in the settings. For now, they can influence in the background,
 * with no user-configurable settings
 */

export const BusinessProfileCard = withForm({
  ...generalFormOptions,
  render: ({ form }) => {
    const id = form.formId

    return (
      <Section
        title="Business profile"
        description="Helps Figtree tailor templates, suggestions, and your setup guide."
      >
        Hi
        {/**
         *    <form.AppField name="industry">
          {(field) => (
            <field.Select
              id={`${id}-${field.name}`}
              htmlFor={`${id}-${field.name}`}
              label="Industry"
              placeholder="Select an option"
              items={INDUSTRY_OPTIONS}
            >
              {INDUSTRY_OPTIONS.map((industry) => (
                <SelectItem key={industry.value} value={industry.value}>
                  {industry.label}
                </SelectItem>
              ))}
            </field.Select>
          )}
        </form.AppField>
         */}
      </Section>
    )
  },
})
