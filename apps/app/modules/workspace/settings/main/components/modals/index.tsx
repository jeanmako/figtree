"use client"

import { WorkspaceGeneralSettings } from "@figtree/modules/workspace/types"
import { ChangeCurrencyModal } from "@/modules/workspace/settings/main/components/modals/currency-modal"
import { ChangeSlugModal } from "@/modules/workspace/settings/main/components/modals/slug-modal"
import { CurrencyCode } from "@figtree/utils/constants/currencies"
import { BusinessDetailsModal } from "./business-details-modal"
import { WorkspaceAddressModal } from "./workspace-address-modal"
import { ContactDetailsModal } from "./workspace-contact-details-modal"
type Props = {
  workspace: WorkspaceGeneralSettings
}

export const GeneralSettingsModals = ({ workspace }: Props) => {
  return (
    <>
      <ChangeCurrencyModal
        currencyCode={workspace.regional.currencyCode as CurrencyCode}
      />
      <ChangeSlugModal slug={workspace.profile.slug} />
      <BusinessDetailsModal />
      <WorkspaceAddressModal workspace={workspace} />
      <ContactDetailsModal contact={workspace.contact} />
    </>
  )
}
