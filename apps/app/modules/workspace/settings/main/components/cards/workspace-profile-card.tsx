"use client"

import { withForm } from "@figtree/ui/hooks/form-hook"
import { Clickable, StaticItem } from "@figtree/ui/components/shared/clickable"
import { Icons } from "@figtree/ui/components/icons"
import { Button } from "@figtree/ui/components/button"
import { Section } from "@figtree/ui/components/shared/section"
import { generalFormOptions } from "../../form"
import { useSettingsModal } from "@/modules/settings/hooks/create-modal-param"
import { useNavigationGuard } from "@/modules/settings/hooks/save-bar-context"

export const WorkspaceProfileCard = withForm({
  ...generalFormOptions,
  props: { slug: "" },
  render: function Render({ form, slug }) {
    const id = form.formId
    const { open } = useSettingsModal()
    const guard = useNavigationGuard()

    return (
      <Section
        title="Workspace profile"
        description="The name clients know you by, the web address your team uses and your website."
      >
        <Clickable>
          <StaticItem
            title="Workspace handle"
            description={`figtree.app/${slug}`}
            leftAddon={<Icons.link />}
            rightAddon={
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  if (guard()) open("slug")
                }}
              >
                Change
              </Button>
            }
          />
        </Clickable>
        <div className="flex w-full grow flex-col gap-y-3">
          <form.AppField name="name">
            {(field) => (
              <field.Input
                id={`${id}-${field.name}`}
                htmlFor={`${id}-${field.name}`}
                label="Workspace name"
                placeholder="Growth"
              />
            )}
          </form.AppField>
          <form.AppField name="website">
            {(field) => (
              <field.Input
                id={`${id}-${field.name}`}
                htmlFor={`${id}-${field.name}`}
                label="Workspace website"
                placeholder="https://mysite.com"
                inputMode="url"
              />
            )}
          </form.AppField>
        </div>
      </Section>
    )
  },
})
