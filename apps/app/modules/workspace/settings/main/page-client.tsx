"use client"
import { useSettingsModals } from "./hooks/use-settings-modals"
import { Page } from "@figtree/ui/components/shared/page"
import { Heading } from "@figtree/ui/components/shared/heading"
import { Section } from "@figtree/ui/components/shared/section"
import { Layout, LayoutSection } from "@figtree/ui/components/shared/layout"
import {
  Clickable,
  ClickableItem,
} from "@figtree/ui/components/shared/clickable"
import { WorkspaceProfileModal } from "./components/modals/profile-modal"
import {
  BusinessDetailsCard,
  ClientContactCard,
  WorkspaceProfileCard,
  RegionalSettingsCard,
} from "./components/cards/"
import { useGeneralSettingsForm } from "./hooks/use-general-form"
import { WorkspaceSettings } from "./form"
import { useWorkspaceGeneralDetailsQuery } from "./hooks/workspace-general-detail-query"

type Props = {}

export const GeneralSettingsPageClient = (props: Props) => {
  const { data: workspace } = useWorkspaceGeneralDetailsQuery()

  const form = useGeneralSettingsForm({
    name: workspace?.profile.name as string,
    website: workspace?.contact.website as string,
    timezone: workspace?.regional.timezone as string,
    fiscalYearStartMonth: workspace?.regional.fiscalYearStartMonth as number,
  })
  const popup = useSettingsModals()
  return (
    <Page width="narrow">
      <Heading title="General" className="mb-2" />
      <Layout>
        <LayoutSection>
          <WorkspaceProfileCard form={form} />
        </LayoutSection>
        <LayoutSection>
          <BusinessDetailsCard />
        </LayoutSection>
        <LayoutSection>
          <ClientContactCard />
        </LayoutSection>
        <LayoutSection>
          <RegionalSettingsCard form={form} currencyCode="USD" />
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

      <WorkspaceProfileModal />
    </Page>
  )
}
