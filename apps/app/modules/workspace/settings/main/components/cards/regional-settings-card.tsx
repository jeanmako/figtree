import { currencyLabel, MONTH_OPTIONS } from "@/modules/workspace/constants"
import {
  Clickable,
  ClickableItem,
} from "@figtree/ui/components/shared/clickable"
import { Section } from "@figtree/ui/components/shared/section"
import { Icons } from "@figtree/ui/components/icons"
import { Badge } from "@figtree/ui/components/badge"
import { SelectItem } from "@figtree/ui/components/select"
import { withForm } from "@figtree/ui/hooks/form-hook"
import { generalFormOptions } from "../../form"
import { useSettingsModal } from "@/modules/settings/hooks/create-modal-param"
import Link from "next/link"

type Props = {}

export const RegionalSettingsCard = withForm({
  ...generalFormOptions,
  props: { currencyCode: "USD" },
  render: function Render({ form, currencyCode }) {
    const id = form.formId
    const { open } = useSettingsModal()
    return (
      <Section
        title="Regional settings"
        description="Currency, time zone, and fiscal year used across documents and reports."
        footer={
          <p>
            To change your personal time zone and language, go to{" "}
            <Link href="/account">account settings</Link>.
          </p>
        }
      >
        <Clickable>
          <ClickableItem
            title="Currency"
            description="Default for new packages, invoices, and reports."
            onClick={() => open("currency")}
            rightAddon={
              <div className="flex flex-row items-center gap-x-2">
                <Badge>{currencyLabel(currencyCode)}</Badge>
                <Icons.chevronRight className="text-super" />
              </div>
            }
          />
        </Clickable>
        <form.AppField name="timezone">
          {(field) => (
            <field.TimezoneSelector
              id={`${id}-${field.name}`}
              htmlFor={`${id}-${field.name}`}
              label="Time zone"
              description="Sets the time for deadlines, reminders, and reports."
            />
          )}
        </form.AppField>
        <form.AppField name="fiscalYearStartMonth">
          {(field) => (
            <field.Select
              id={`${id}-${field.name}`}
              htmlFor={`${id}-${field.name}`}
              label="Fiscal year starts"
              description="Used for annual and profitability reports. Defaults to January."
              items={MONTH_OPTIONS}
            >
              {MONTH_OPTIONS.map((month) => (
                <SelectItem key={month.value} value={month.value}>
                  {month.label}
                </SelectItem>
              ))}
            </field.Select>
          )}
        </form.AppField>
      </Section>
    )
  },
})
