"use client"

import { useQueryStates } from "nuqs"
import { useCallback } from "react"
import { onboardingParsers, type OnboardingParams } from "../lib/search-params"
import {
  ANSWER_SUBSTEPS,
  previousSubstep,
  resolveSubstep,
  type AnswerSubstep,
} from "../lib/substeps"

export function useOnboardingProgress() {
  const [answers, setAnswers] = useQueryStates(onboardingParsers, {
    history: "push",
  })

  const substep = resolveSubstep(answers)
  const previous = previousSubstep(substep)

  // Forward: write the answer. `substep` re-derives from the URL
  const answerSubstep = useCallback(
    (values: OnboardingParams) => setAnswers(values),
    [setAnswers]
  )

  // Jump back: clear the target and every answer after it, so a stale later
  // answer can't make the derivation skip ahead again
  const goToSubstep = useCallback(
    (target: AnswerSubstep) => {
      const patch: OnboardingParams = {}
      for (const key of ANSWER_SUBSTEPS.slice(
        ANSWER_SUBSTEPS.indexOf(target)
      )) {
        patch[key] = null
      }
      void setAnswers(patch)
    },
    [setAnswers]
  )

  const backSubstep = useCallback(() => {
    if (previous) goToSubstep(previous)
  }, [previous, goToSubstep])

  return {
    substep,
    answers,
    canGoBackSubstep: previous !== null,
    answerSubstep,
    backSubstep,
    goToSubstep,
  }
}
