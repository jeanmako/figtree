import { Icons } from "@figtree/ui/components/icons"
import {
  Clickable,
  ClickableItem,
} from "@figtree/ui/components/shared/clickable"
import { Section } from "@figtree/ui/components/shared/section"
import { useSettingsModal } from "@/modules/settings/hooks/create-modal-param"
import { formatAddress } from "@/modules/workspace/settings/main/misc"
import { AddressType } from "@figtree/db/schemas"
type Props = {
  address: AddressType | null
  contact: {
    contactEmail: string
    phone: string | null
  }
}

export const ClientContactCard = ({ address, contact }: Props) => {
  const { open } = useSettingsModal()
  return (
    <Section
      title="Client contact"
      description="How clients reach you. Shown on proposals, invoices, and your client portal."
    >
      <Clickable>
        <ClickableItem
          leftAddon={<Icons.building2 />}
          title="Workspace contact details"
          description={`${contact.contactEmail}${contact.phone ? ` · ${contact.phone}` : "No phone number"}`}
          onClick={() => open("contact")}
        />
        <ClickableItem
          leftAddon={<Icons.location />}
          title="Business address"
          description={
            address ? formatAddress(address) : "Add a business address"
          }
          onClick={() => open("address")}
        />
      </Clickable>
    </Section>
  )
}
