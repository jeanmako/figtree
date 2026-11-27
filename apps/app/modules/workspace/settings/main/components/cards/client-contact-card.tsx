import { Icons } from "@figtree/ui/components/icons"
import {
  Clickable,
  ClickableItem,
} from "@figtree/ui/components/shared/clickable"
import { Section } from "@figtree/ui/components/shared/section"
type Props = {}

export const ClientContactCard = (props: Props) => {
  return (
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
  )
}
