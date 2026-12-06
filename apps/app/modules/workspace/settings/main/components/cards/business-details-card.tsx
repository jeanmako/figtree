import {
  Clickable,
  ClickableItem,
} from "@figtree/ui/components/shared/clickable"
import { Section } from "@figtree/ui/components/shared/section"
import { useSettingsModal } from "@/modules/settings/hooks/create-modal-param"
type Props = {}

export const BusinessDetailsCard = (props: Props) => {
  const { open } = useSettingsModal()
  return (
    <Section
      title="Business details"
      description="The legal entity behind your work. Used on agreements, invoices, and tax documents."
    >
      <Clickable>
        <ClickableItem
          title="Add your business details"
          description="Your legal name and address appear on agreements and invoices."
          onClick={() => open("biz_details")}
        />
      </Clickable>
    </Section>
  )
}
