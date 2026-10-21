import { parseAsString, parseAsStringLiteral, type inferParserType } from "nuqs"
import { ONBOARDING_STEPS } from "./types"

export const onboardingParsers = {
  step: parseAsStringLiteral([...ONBOARDING_STEPS, "completed"] as const),
  stage: parseAsString,
  industry: parseAsString,
  model: parseAsString,
  goals: parseAsString,
  workspace: parseAsString,
}

export type OnboardingParams = Partial<
  inferParserType<typeof onboardingParsers>
>
