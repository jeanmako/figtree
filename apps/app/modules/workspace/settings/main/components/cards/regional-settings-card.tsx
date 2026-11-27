import {
  Clickable,
  ClickableItem,
} from "@figtree/ui/components/shared/clickable"
import { Section } from "@figtree/ui/components/shared/section"
import { Icons } from "@figtree/ui/components/icons"
import { Badge } from "@figtree/ui/components/badge"
import {
  Select,
  SelectTrigger,
  SelectItem,
  SelectContent,
  SelectValue,
} from "@figtree/ui/components/select"
import { TimezoneSelector } from "@figtree/ui/components/timezone-selector"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@figtree/ui/components/field"

type Props = {}

const months = [
  {
    value: 1,
    label: "January",
  },
  {
    value: 2,
    label: "February",
  },
  {
    value: 3,
    label: "March",
  },
]

export const RegionalSettingsCard = (props: Props) => {
  return (
    <Section
      title="Regional settings"
      description="Currency, time zone, and fiscal year used across documents and reports."
      footer={
        <p>
          To change you user level time zone and language, visit your account
          settings.
        </p>
      }
    >
      <Clickable>
        <ClickableItem
          title="Currency"
          description="Default for new packages, invoices, and reports."
          rightAddon={
            <div className="flex flex-row items-center gap-x-2">
              <Badge>US Dollar (USD $)</Badge>
              <Icons.chevronRight className="text-super" />
            </div>
          }
        />
      </Clickable>
      <Field>
        <FieldLabel>Time zone</FieldLabel>
        <TimezoneSelector name="timezone" onValueChange={() => {}} />
        <FieldDescription>
          Sets the time for deadlines, reminders, and reports.
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Fiscal year starts</FieldLabel>
        <Select
          name="fiscal_year"
          defaultValue={1}
          onValueChange={() => {}}
          items={months}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select a month" />
          </SelectTrigger>
          <SelectContent>
            {months.map((month) => (
              <SelectItem key={month.value} value={month.value}>
                {month.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldDescription>
          Used for annual and profitability reports. Defaults to January.
        </FieldDescription>
      </Field>
    </Section>
  )
}
