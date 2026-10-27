import type { OnboardingParams } from "./search-params"

export const ANSWER_SUBSTEPS = ["stage", "industry", "model", "goals"] as const
export type AnswerSubstep = (typeof ANSWER_SUBSTEPS)[number]
export type WorkspaceSubstep = AnswerSubstep | "details"

const isAnswered = (value: unknown) =>
  value != null && !(Array.isArray(value) && value.length === 0)

export function resolveSubstep(
  answers: Pick<OnboardingParams, AnswerSubstep>
): WorkspaceSubstep {
  return ANSWER_SUBSTEPS.find((key) => !isAnswered(answers[key])) ?? "details"
}

export function previousSubstep(
  current: WorkspaceSubstep
): AnswerSubstep | null {
  const index =
    current === "details"
      ? ANSWER_SUBSTEPS.length
      : ANSWER_SUBSTEPS.indexOf(current)
  return ANSWER_SUBSTEPS[index - 1] ?? null
}
