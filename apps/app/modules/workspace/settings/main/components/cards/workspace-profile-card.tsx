"use client"

import { withForm } from "@figtree/ui/hooks/form-hook"
import {
  Clickable,
  ClickableItem,
  StaticItem,
} from "@figtree/ui/components/shared/clickable"
import { Icons } from "@figtree/ui/components/icons"
import { Button } from "@figtree/ui/components/button"
import { Section } from "@figtree/ui/components/shared/section"
import { generalFormOptions } from "../../form"
import { useSettingsModal } from "@/modules/settings/hooks/create-modal-param"

type Props = {}

export const WorkspaceProfileCard = withForm({
  ...generalFormOptions,
  render: ({ form }) => {
    const id = form.formId
    const open = useSettingsModal()

    return (
      <Section
        title="Workspace profile"
        description="The name clients know you by, the web address your team uses and your website."
      >
        <Clickable>
          <StaticItem
            title="Workspace URL"
            description="figtree.app/acme-design"
            leftAddon={<Icons.link />}
            rightAddon={
              <Button
                variant="outline"
                size="sm"
                nativeButton={false}
                render={<span />}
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
                // disabled={pending}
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
                // disabled={pending}
              />
            )}
          </form.AppField>
        </div>
      </Section>
    )
  },
})
