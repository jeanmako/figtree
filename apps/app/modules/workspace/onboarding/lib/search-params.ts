import {
  parseAsArrayOf,
  parseAsString,
  parseAsStringLiteral,
  type inferParserType,
} from "nuqs"

import {
  OnboardingGoal,
  BusinessStage,
  DeliveryModel,
} from "@figtree/modules/workspace/types"

export const onboardingParsers = {
  stage: parseAsStringLiteral(BusinessStage),
  industry: parseAsString,
  model: parseAsArrayOf(parseAsStringLiteral(DeliveryModel)),
  goals: parseAsArrayOf(parseAsStringLiteral(OnboardingGoal)),
}

export type OnboardingParams = Partial<
  inferParserType<typeof onboardingParsers>
>
