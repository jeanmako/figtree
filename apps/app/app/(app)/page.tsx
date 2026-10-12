import { Button } from "@figtree/ui/components/button"
import { Page } from "@figtree/ui/components/shared/page"
export default function Homepage() {
  return (
    <Page breadcrumb={{ title: "Home" }} fullWidth>
      <div className="flex p-6">
        <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
          <div>
            <h1 className="font-medium">Project ready!</h1>
            <p>You may now add components and start building.</p>
            <p>We&apos;ve already added the button component for you.</p>
            <Button className="mt-2 mr-2">Button</Button>
            <Button className="mt-2 mr-2" variant="secondary">
              Button
            </Button>
            <Button className="mt-2 mr-2" variant="outline">
              Button
            </Button>
            <Button className="mt-2" variant="ghost">
              Button
            </Button>
          </div>
          <div className="text-muted-foreground font-mono text-xs">
            (Press <kbd>d</kbd> to toggle dark mode)
          </div>
        </div>
      </div>
    </Page>
  )
}
