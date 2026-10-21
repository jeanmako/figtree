"use client"

import { OnboardingStep } from "../lib/types"
import { Button } from "@figtree/ui/components/button"
import { useOnboardingProgress } from "../hooks/use-onboarding-progress"

type Props = {
  step: OnboardingStep
  text: string
  className?: string
}

export const NextButton = ({ step, text = "Next", className }: Props) => {
  const { continueTo } = useOnboardingProgress()

  return (
    <Button
      variant="ghost"
      onClick={() => continueTo(step)}
      className={className}
    >
      {text}
    </Button>
  )
}
