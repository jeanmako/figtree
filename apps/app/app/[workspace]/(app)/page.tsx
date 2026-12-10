"use client"

import * as React from "react"
import Link from "next/link"

import type { SetupStatus } from "@/modules/workspace/misc"
import { buttonVariants } from "@figtree/ui/components/button"
import {
  SetupGuide,
  SetupGuideContent,
  SetupGuideControls,
  SetupGuideDescription,
  SetupGuideDismiss,
  SetupGuideHeader,
  SetupGuideInfo,
  SetupGuideItem,
  SetupGuideItemActions,
  SetupGuideItemContent,
  SetupGuideItemDescription,
  SetupGuideItemHeader,
  SetupGuideItemIllustration,
  SetupGuideItems,
  SetupGuideItemCheckbox,
  SetupGuideItemTitle,
  SetupGuideProgress,
  SetupGuideSection,
  SetupGuideSectionContent,
  SetupGuideSectionHeader,
  SetupGuideSections,
  SetupGuideSectionTitle,
  SetupGuideSectionTrigger,
  SetupGuideTitle,
  SetupGuideToggle,
} from "@figtree/ui/components/shared/setup-guide"
import { Page } from "@figtree/ui/components/shared/page"
import { Heading } from "@figtree/ui/components/shared/heading"
import { mockSetupStatus } from "@/modules/workspace/misc"
import { CountrySelector } from "@figtree/ui/components/country-selector"
import { PhoneInput } from "@figtree/ui/components/phone-input"

export type { SetupStatus }

interface GuideAction {
  label: string
  href: string
}

interface GuideItem {
  id: string
  title: string
  description: string
  completed: boolean
  primary: GuideAction
  secondary?: GuideAction
  illustration?: React.ReactNode
}

interface GuideSection {
  id: string
  title: string
  items: GuideItem[]
}

export function buildSetupSections(
  status: SetupStatus,
  workspace: string
): GuideSection[] {
  const to = (path: string) => `/${workspace}${path}`

  const sections: GuideSection[] = [
    {
      id: "business",
      title: "Set up your business",
      items: [
        {
          id: "business-profile",
          title: "Complete your business profile",
          description:
            "Add your logo, business name and contact email. They appear on your commitments and invoices, so clients recognize you at a glance.",
          completed: status.hasBusinessProfile,
          primary: { label: "Edit profile", href: to("/settings/business") },
        },
        ...(status.expectsTeam
          ? [
              {
                id: "invite-team",
                title: "Invite your team",
                description:
                  "Bring in teammates so approvals, client requests and project knowledge don't live with one person.",
                completed: status.hasTeammates,
                primary: {
                  label: "Invite members",
                  href: to("/settings/members"),
                },
              },
            ]
          : []),
        {
          id: "invoicing",
          title: "Set up invoicing",
          description:
            "Choose your currency, payment terms and invoice numbering once, and every invoice you send follows them.",
          completed: status.hasInvoiceSettings,
          primary: {
            label: "Set up invoicing",
            href: to("/settings/invoicing"),
          },
        },
      ],
    },
    {
      id: "offer",
      title: "Define what you offer",
      items: [
        {
          id: "first-service",
          title: "Add your first service",
          description:
            "Services are what you sell. Describe what each one includes and excludes, so scope is clear before the work starts.",
          completed: status.hasService,
          primary: { label: "Add service", href: to("/services/new") },
        },
        {
          id: "first-package",
          title: "Create a package",
          description:
            "Bundle services into a package with priced line items you can reuse across clients.",
          completed: status.hasPackage,
          primary: { label: "Create package", href: to("/packages/new") },
        },
      ],
    },
    {
      id: "scope",
      title: "Protect your scope",
      items: [
        {
          id: "first-client",
          title: "Add your first client",
          description:
            "Add the client you're working with, or about to. Commitments, requests and invoices all hang off a client.",
          completed: status.hasClient,
          primary: { label: "Add client", href: to("/clients/new") },
        },
        {
          id: "first-commitment",
          title: "Create your first commitment",
          description:
            "Record what you've agreed: what's included, what's excluded, who is responsible and what counts as done. This is what Figtree protects.",
          completed: status.hasCommitment,
          primary: {
            label: "Create commitment",
            href: to("/commitments/new"),
          },
        },
        {
          id: "first-request",
          title: "Log a client request",
          description:
            "Log something a client asked for and see it checked against the commitment: in scope, a revision, or a change that needs approval.",
          completed: status.hasRequest,
          primary: { label: "Log request", href: to("/requests/new") },
        },
      ],
    },
    {
      id: "paid",
      title: "Get paid",
      items: [
        {
          id: "first-invoice",
          title: "Send your first invoice",
          description:
            "Invoice a client straight from Figtree, linked to the commitment it belongs to.",
          completed: status.hasSentInvoice,
          primary: { label: "Create invoice", href: to("/invoices/new") },
        },
      ],
    },
    {
      id: "plan",
      title: "After your trial",
      items: [
        {
          id: "choose-plan",
          title: "Choose a plan",
          description:
            "Pick a plan before your trial ends so your workspace keeps running without interruption.",
          completed: status.hasActiveSubscription,
          primary: { label: "Choose a plan", href: to("/settings/billing") },
        },
      ],
    },
  ]

  return sections
}

interface FigtreeSetupGuideProps {
  workspace: string
  /** Undefined while `setup.status` is loading or failed: renders nothing. */
  status?: SetupStatus
  /** Persist server-side (`setupGuideDismissedAt`), then hide the guide. */
  onDismiss?: () => void
}

export default function FigtreeSetupGuide({
  status,
  ...props
}: FigtreeSetupGuideProps) {
  // Mount the inner component only once data exists: its open section and
  // item are initialized from `status` on mount, so it can't start empty and
  // stay that way.
  // if (!status) return null
  return <FigtreeSetupGuideInner status={mockSetupStatus} {...props} />
}

function FigtreeSetupGuideInner({
  workspace,
  status,
  onDismiss,
}: FigtreeSetupGuideProps & { status: SetupStatus }) {
  const sections = React.useMemo(
    () => buildSetupSections(status, workspace),
    [status, workspace]
  )

  const items = sections.flatMap((section) => section.items)
  const completedCount = items.filter((item) => item.completed).length

  // Initial state is computed from live data on mount. Each step navigates
  // away to do the work, so coming back lands on the next incomplete step.
  const firstOpenSection = sections.find((s) =>
    s.items.some((item) => !item.completed)
  )
  const [activeSection, setActiveSection] = React.useState<string | null>(
    firstOpenSection?.id ?? null
  )
  const [activeItem, setActiveItem] = React.useState<string | null>(
    firstOpenSection?.items.find((item) => !item.completed)?.id ?? null
  )

  const handleSectionChange = (id: string | null) => {
    setActiveSection(id)
    const section = sections.find((s) => s.id === id)
    setActiveItem(
      (section?.items.find((item) => !item.completed) ?? section?.items[0])
        ?.id ?? null
    )
  }

  // Nothing left to do: the guide gets out of the way.
  if (completedCount === items.length) return null

  return (
    <Page width="medium">
      <Heading title="Good evening, let's get to work" className="mb-2" />
      <SetupGuide
        activeSection={activeSection}
        onActiveSectionChange={handleSectionChange}
        activeItem={activeItem}
        onActiveItemChange={setActiveItem}
      >
        <SetupGuideHeader>
          <SetupGuideInfo>
            <SetupGuideTitle>Setup guide</SetupGuideTitle>
            <SetupGuideDescription>
              Use this guide to get your business running on Figtree.
            </SetupGuideDescription>
            <SetupGuideProgress
              completed={completedCount}
              total={items.length}
              showBar={false}
            />
          </SetupGuideInfo>
          <SetupGuideControls>
            {onDismiss && <SetupGuideDismiss onClick={onDismiss} />}
            <SetupGuideToggle />
          </SetupGuideControls>
        </SetupGuideHeader>
        <SetupGuideContent>
          <SetupGuideSections>
            {sections.map((section) => (
              <SetupGuideSection key={section.id} value={section.id}>
                <SetupGuideSectionHeader>
                  <SetupGuideSectionTitle>
                    {section.title}
                  </SetupGuideSectionTitle>
                  <SetupGuideSectionTrigger />
                </SetupGuideSectionHeader>
                <SetupGuideSectionContent>
                  <SetupGuideItems>
                    {section.items.map((item) => (
                      <SetupGuideItem
                        key={item.id}
                        value={item.id}
                        completed={item.completed}
                      >
                        <SetupGuideItemHeader>
                          <SetupGuideItemCheckbox />
                          <SetupGuideItemTitle>
                            {item.title}
                          </SetupGuideItemTitle>
                          {item.illustration && (
                            <SetupGuideItemIllustration>
                              {item.illustration}
                            </SetupGuideItemIllustration>
                          )}
                        </SetupGuideItemHeader>
                        <SetupGuideItemContent>
                          <SetupGuideItemDescription>
                            {item.description}
                          </SetupGuideItemDescription>
                          <SetupGuideItemActions>
                            <Link
                              href={item.primary.href}
                              className={buttonVariants()}
                            >
                              {item.primary.label}
                            </Link>
                            {item.secondary && (
                              <Link
                                href={item.secondary.href}
                                className={buttonVariants({ variant: "ghost" })}
                              >
                                {item.secondary.label}
                              </Link>
                            )}
                          </SetupGuideItemActions>
                        </SetupGuideItemContent>
                      </SetupGuideItem>
                    ))}
                  </SetupGuideItems>
                </SetupGuideSectionContent>
              </SetupGuideSection>
            ))}
          </SetupGuideSections>
        </SetupGuideContent>
      </SetupGuide>
      <CountrySelector name="countryCode" onValueChange={() => {}} />
      <PhoneInput />
    </Page>
  )
}
