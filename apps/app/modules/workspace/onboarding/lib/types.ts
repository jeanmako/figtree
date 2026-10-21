export const ONBOARDING_STEPS = ["workspace", "completed"] as const

export type OnboardingStep = (typeof ONBOARDING_STEPS)[number]
