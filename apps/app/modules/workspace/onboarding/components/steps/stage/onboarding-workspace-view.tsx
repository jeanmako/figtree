import React from "react"
import { OnboardingStageStepForm } from "./form"
import { Page } from "@figtree/ui/components/shared/page"

type Props = {}

const OnboardingPageClient = (props: Props) => {
  return (
    <Page width="narrow" className="flex h-full items-start justify-center">
      <OnboardingStageStepForm />
    </Page>
  )
}

export default OnboardingPageClient
