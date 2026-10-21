"use client"

import { useQueryStates } from "nuqs"
import { useCallback } from "react"
import {
  onboardingParsers,
  type OnboardingParams,
} from "@/modules/workspace/onboarding/lib/search-params"
import type { OnboardingStep } from "@/modules/workspace/onboarding/lib/types"

const PRE_WORKSPACE_STEPS: OnboardingStep[] = ["workspace"]

export function useOnboardingProgress() {
  const [{ workspace }, setParams] = useQueryStates(onboardingParsers, {
    history: "push",
  })
  const slug = workspace

  const continueTo = useCallback(
    (
      step: OnboardingStep,
      {
        slug: providedSlug,
        params,
      }: { slug?: string; params?: OnboardingParams } = {}
    ) => {
      const resolvedSlug = providedSlug || slug

      return setParams({
        ...params,
        step,
        ...(!PRE_WORKSPACE_STEPS.includes(step) && resolvedSlug
          ? { workspace: resolvedSlug }
          : {}),
      })
    },
    [setParams, slug]
  )

  const finish = useCallback(
    () => setParams({ step: "completed" }),
    [setParams]
  )

  return { continueTo, finish }
}
