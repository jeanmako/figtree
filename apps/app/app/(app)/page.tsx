"use client"

import { Badge } from "@figtree/ui/components/badge"
import { Button } from "@figtree/ui/components/button"
import { Page } from "@figtree/ui/components/shared/page"
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@figtree/ui/components/select"
import { CountrySelector } from "@figtree/ui/components/country-selector"
import { Card } from "@figtree/ui/components/card"
import { CardTitle } from "../../../../packages/ui/src/components/card"

const items = [
  { label: "Next.js", value: "next" },
  { label: "Vite", value: "vite" },
  { label: "Astro", value: "astro" },
]
export default function Homepage() {
  return (
    <Page
      backAction={{ content: "Products", url: "/products" }}
      title="3/4 inch Leather pet collar"
      titleMetadata={<Badge>Paid</Badge>}
      additionalMetadata={"SKU: 123456"}
      primaryAction={{ content: "Save", disabled: true }}
      secondaryActions={[
        { content: "Duplicate", onAction: () => {} },
        { content: "View on your store", url: "/store", external: true },
      ]}
      actionGroups={[
        {
          title: "Promote",
          actions: [{ content: "Share on Facebook", onAction: () => {} }],
        },
      ]}
      pagination={{
        hasPrevious: true,
        hasNext: true,
        onNext: () => {},
        onPrevious: () => {},
      }}
    >
      <div className="flex p-6">
        <Card className="w-full">
          <CardTitle>This is the title</CardTitle>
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
              <Button className="mt-2" variant="critical">
                Button
              </Button>
            </div>
            <div className="flex flex-row items-center gap-x-2">
              <Badge>Paid</Badge>
              <Badge variant="success">Paid</Badge>
              <Badge variant="warning">Paid</Badge>
              <Badge variant="error">Paid</Badge>
              <Badge variant="info">Paid</Badge>
            </div>
            <CountrySelector name="name" onValueChange={() => {}} />
            <Select defaultValue="next" items={items}>
              <SelectTrigger aria-label="Select framework">
                <SelectValue />
              </SelectTrigger>
              <SelectPopup>
                {items.map(({ label, value }) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectPopup>
            </Select>
            <div className="text-muted-foreground font-mono text-xs">
              (Press <kbd>d</kbd> to toggle dark mode)
            </div>
          </div>
        </Card>
      </div>
    </Page>
  )
}
