"use client"

import { CurrencyCode } from "@figtree/utils/constants/currencies"
import { Page } from "@figtree/ui/components/shared/page"
import { Heading } from "@figtree/ui/components/shared/heading"
import { Section } from "@figtree/ui/components/shared/section"
import { Layout, LayoutSection } from "@figtree/ui/components/shared/layout"
import {
  Clickable,
  ClickableItem,
} from "@figtree/ui/components/shared/clickable"
import { useSettingsModal } from "@/modules/settings/hooks/create-modal-param"
import {
  BusinessDetailsCard,
  ClientContactCard,
  WorkspaceProfileCard,
  RegionalSettingsCard,
} from "./components/cards"
import { useGeneralSettingsForm } from "./hooks/use-general-form"
import { useWorkspaceGeneralDetailsQuery } from "./hooks/workspace-general-detail-query"
import { ChangeCurrencyModal } from "./components/modals/currency-modal"
import { ChangeSlugModal } from "./components/modals/slug-modal"

export function GeneralSettingsPageClient() {
  const { data: workspace } = useWorkspaceGeneralDetailsQuery() // suspense: always defined
  const form = useGeneralSettingsForm(workspace)
  const { open } = useSettingsModal()

  return (
    <Page width="narrow">
      <Heading title="General" className="mb-2" />
      <Layout>
        <LayoutSection>
          <WorkspaceProfileCard form={form} slug={workspace.profile.slug} />
        </LayoutSection>
        <LayoutSection>
          <BusinessDetailsCard />
        </LayoutSection>
        <LayoutSection>
          <ClientContactCard />
        </LayoutSection>
        <LayoutSection>
          <RegionalSettingsCard
            form={form}
            currencyCode={workspace.regional.currencyCode}
          />
        </LayoutSection>
        <LayoutSection>
          <Section title="Danger zone">
            <Clickable>
              <ClickableItem
                title="Archive workspace"
                description="Archiving makes this workspace read-only for you, your team, and your clients. You can restore it later."
                onClick={() => open("archive")}
              />
            </Clickable>
          </Section>
        </LayoutSection>
      </Layout>

      {/* modals live outside any <form>, all driven by the factory hook */}
      <ChangeCurrencyModal
        currencyCode={workspace.regional.currencyCode as CurrencyCode}
      />
      <ChangeSlugModal slug={workspace.profile.slug} />
    </Page>
  )
}
