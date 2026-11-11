import {
  parseAsArrayOf,
  parseAsStringLiteral,
  type inferParserType,
} from "nuqs"

import {
  OnboardingGoal,
  BusinessStage,
  EngagementModel,
  WorkspaceIndustry,
} from "@figtree/modules/workspace/types"

export const onboardingParsers = {
  stage: parseAsStringLiteral(BusinessStage),
  industry: parseAsStringLiteral(WorkspaceIndustry),
  model: parseAsArrayOf(parseAsStringLiteral(EngagementModel)),
  goals: parseAsArrayOf(parseAsStringLiteral(OnboardingGoal)),
}

export type OnboardingParams = Partial<
  inferParserType<typeof onboardingParsers>
>
