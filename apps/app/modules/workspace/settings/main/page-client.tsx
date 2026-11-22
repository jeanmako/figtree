"use client"

import { Page } from "@figtree/ui/components/shared/page"
import { Heading } from "@figtree/ui/components/shared/heading"
import { Section } from "@figtree/ui/components/shared/section"
import { Layout, LayoutSection } from "@figtree/ui/components/shared/layout"
import {
  Clickable,
  ClickableItem,
} from "@figtree/ui/components/shared/clickable"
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
import { Button } from "@figtree/ui/components/button"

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

export const GeneralSettingsPageClient = (props: Props) => {
  return (
    <Page width="narrow">
      <Heading title="General" className="mb-2" />
      <Layout>
        <LayoutSection>
          <Section
            title="Workspace profile"
            description="The name clients know you by, the web address your team uses and your website."
            action={
              <Button variant="ghost" size="icon">
                <Icons.pencil />
              </Button>
            }
          >
            <Clickable>
              <ClickableItem
                href="/"
                title="Workspace name"
                description="Acme Design"
                leftAddon={<Icons.home2 />}
                rightAddon={null}
              />
              <ClickableItem
                href="/"
                title="Workspace URL"
                description="figtree.app/acme-design"
                leftAddon={<Icons.link />}
                rightAddon={null}
              />
              <ClickableItem
                href="/"
                title="Workspace website"
                description="https://acme.design"
                leftAddon={<Icons.website />}
                rightAddon={null}
              />
            </Clickable>
          </Section>
        </LayoutSection>
        <LayoutSection>
          <Section
            title="Business details"
            description="The legal entity behind your work. Used on agreements, invoices, and tax documents."
          >
            <Clickable>
              <ClickableItem
                title="Add your business details"
                description="Your legal name and address appear on agreements and invoices."
              />
            </Clickable>
          </Section>
        </LayoutSection>
        <LayoutSection>
          <Section
            title="Client contact"
            description="How clients reach you. Shown on proposals, invoices, and your client portal."
          >
            <Clickable>
              <ClickableItem
                leftAddon={<Icons.building2 />}
                title="Workspace contact details"
                description="hello@acme.co · No phone number"
              />
              <ClickableItem
                leftAddon={<Icons.location />}
                title="Business address"
                description="Tampa 34056, Florida, United States"
              />
            </Clickable>
          </Section>
        </LayoutSection>
        <LayoutSection>
          <Section
            title="Regional settings"
            description="Currency, time zone, and fiscal year used across documents and reports."
            footer={
              <p>
                To change you user level time zone and language, visit your
                account settings.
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
        </LayoutSection>
        <LayoutSection>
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
        </LayoutSection>
        <LayoutSection>
          <Section
            title="Danger zone"
            // description="Helps Figtree tailor templates, suggestions, and your setup guide."
          >
            <Clickable>
              <ClickableItem
                title="Archive workspace"
                description="Archiving makes this workspace read-only for you, your team, and your clients. You can restore it later."
              />
            </Clickable>
          </Section>
        </LayoutSection>
      </Layout>
    </Page>
  )
}
