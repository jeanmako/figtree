import {
  parseAsArrayOf,
  parseAsStringLiteral,
  type inferParserType,
} from "nuqs"

import {
  OnboardingGoal,
  BusinessStage,
  DeliveryModel,
  WorkspaceIndustry,
} from "@figtree/modules/workspace/types"

export const onboardingParsers = {
  stage: parseAsStringLiteral(BusinessStage),
  industry: parseAsStringLiteral(WorkspaceIndustry),
  model: parseAsArrayOf(parseAsStringLiteral(DeliveryModel)),
  goals: parseAsArrayOf(parseAsStringLiteral(OnboardingGoal)),
}

export type OnboardingParams = Partial<
  inferParserType<typeof onboardingParsers>
>
