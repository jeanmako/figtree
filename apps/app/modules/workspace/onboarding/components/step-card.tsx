"use client"

import { Button } from "@figtree/ui/components/button"
import { Icons } from "@figtree/ui/components/icons"
import { Page } from "@figtree/ui/components/shared/page"
import { StackedCard } from "@figtree/ui/components/shared/stacked-card"
import type { ReactNode } from "react"
import { useOnboardingProgress } from "../hooks/use-onboarding-progress"

type Props = {
  title: string
  description: string
  formId: string
  nextLabel?: string
  children: ReactNode
}

export function OnboardingStepCard({
  title,
  description,
  formId,
  nextLabel = "Next",
  children,
}: Props) {
  const { canGoBackSubstep, backSubstep } = useOnboardingProgress()

  return (
    <Page
      width="medium"
      glass
      className="flex h-full items-start justify-center"
    >
      <StackedCard
        title={title}
        description={description}
        footer={
          <div className="flex items-center justify-between">
            <Button
              type="button"
              disabled={canGoBackSubstep}
              variant="ghost"
              onClick={backSubstep}
            >
              <Icons.chevronLeft className="size-3.75" />
              Back
            </Button>
            <Button type="submit" form={formId} variant="ghost">
              {nextLabel}
              <Icons.chevronRight className="size-3.75" />
            </Button>
          </div>
        }
      >
        {children}
      </StackedCard>
    </Page>
  )
}
