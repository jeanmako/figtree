import { Icons } from "@figtree/ui/components/icons"
import {
  Clickable,
  ClickableItem,
} from "@figtree/ui/components/shared/clickable"
import { Section } from "@figtree/ui/components/shared/section"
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

export const BusinessProfileCard = (props: Props) => {
  return (
    <Section
      title="Business profile"
      description="Helps Figtree tailor templates, suggestions, and your setup guide."
    >
      <Field>
        <FieldLabel>Industry</FieldLabel>
        <Select
          name="fiscal_year"
          defaultValue={1}
          onValueChange={() => {}}
          items={months}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            {months.map((month) => (
              <SelectItem key={month.value} value={month.value}>
                {month.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field>
        <FieldLabel>How you work with clients</FieldLabel>
        <Select
          name="fiscal_year"
          defaultValue={1}
          onValueChange={() => {}}
          items={months}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            {months.map((month) => (
              <SelectItem key={month.value} value={month.value}>
                {month.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldDescription>Select all that apply.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>What you want Figtree to help with</FieldLabel>
        <Select
          name="fiscal_year"
          defaultValue={1}
          onValueChange={() => {}}
          items={months}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            {months.map((month) => (
              <SelectItem key={month.value} value={month.value}>
                {month.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
    </Section>
  )
}
