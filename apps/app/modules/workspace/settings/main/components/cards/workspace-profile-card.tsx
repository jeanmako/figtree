import {
  Clickable,
  ClickableItem,
} from "@figtree/ui/components/shared/clickable"
import { Icons } from "@figtree/ui/components/icons"
import { Button } from "@figtree/ui/components/button"
import { Section } from "@figtree/ui/components/shared/section"

type Props = {}

export const WorkspaceProfileCard = (props: Props) => {
  return (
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
  )
}
