import { Goal, Model, Stage } from "@figtree/modules/workspace/types"
import {
  supportedIndustries,
  SupportedIndustrySlug,
} from "@figtree/utils/constants/industries"
import { WizardValues } from "./onboarding/lib/wizard"
import {
  CreateWorkspaceInput,
  createWorkspaceInputSchema,
} from "@figtree/modules/workspace/validators"

// For now, we keep both this and the ones inside ./constants. This one will be used for onboarding only.

export const GOAL_OPTIONS: {
  value: Goal
  title: string
  description: string
}[] = [
  {
    value: "prevent_scope_creep",
    title: "Prevent scope creep",
    description: "Keep unplanned work from creeping into agreed scope.",
  },
  {
    value: "clarify_scope",
    title: "Clarify scope and expectations",
    description:
      "Make sure clients understand what's included in the agreement.",
  },
  {
    value: "manage_change_requests",
    title: "Manage client requests and changes",
    description: "Handle new requests and changes to agreed work.",
  },
  {
    value: "track_commitments",
    title: "Keep agreements and responsibilities clear",
    description:
      "Keep track of what was agreed and who is responsible for what.",
  },
]

export const STAGE_OPTIONS: { value: Stage; title: string }[] = [
  { value: "new_business", title: "New business or idea" },
  { value: "existing_business", title: "Existing business" },
]

export const MODEL_OPTIONS: {
  value: Model
  title: string
  description: string
}[] = [
  {
    value: "fixed_scope",
    title: "Fixed-scope projects",
    description: "Work defined by agreed deliverables, scope, or milestones.",
  },
  {
    value: "retainer",
    title: "Ongoing retainers",
    description: "Recurring work delivered for an ongoing fee.",
  },
  {
    value: "time_and_materials",
    title: "Time and materials",
    description:
      "Work billed based on time spent and materials or expenses incurred, as agreed.",
  },
]

const INDUSTRIES = {
  software_development:
    "Web applications, mobile apps, custom software, API development",
  it_services:
    "IT implementation, system integration, cloud setup, technical support",
  design_creative:
    "Brand identity, graphic design, UI/UX design, illustration, motion, animation",
  marketing_advertising:
    "Digital marketing, advertising campaigns, SEO, marketing strategy",
  writing_content: "Website copy, blog articles, technical writing, editing",
  photography_video:
    "Commercial photography, product photography, video shoots, video editing",
  other: "Services that don’t fit into the listed industries",
} satisfies Record<SupportedIndustrySlug, string>

export const INDUSTRY_OPTIONS = supportedIndustries.map((industry) => ({
  ...industry,
  description: INDUSTRIES[industry.value],
}))

export function toCreateWorkspaceInput(
  values: WizardValues
): CreateWorkspaceInput {
  return createWorkspaceInputSchema.parse({
    ...values.stage,
    ...values.goals,
    ...values.model,
    ...values.industry,
    ...values.details,
  })
}

/* -------------------------------------------------------------------------- */
/* Status: everything completion is derived from                              */
/* -------------------------------------------------------------------------- */

// Computed server-side by `setup.status` (see setup.service.ts). Booleans, not
// counts: the guide only needs "has any", and it keeps numbers off the wire.

import { z } from "zod"
import {
  MAX_SLUG_LENGTH,
  MIN_SLUG_LENGTH,
  RESERVED_SLUGS,
  validSlugRegex,
} from "@figtree/lib/slugs"

/**
 * Output of `setup.status`. Booleans only: the guide needs "does the workspace
 * have any X", and keeping counts off the wire means nothing to leak or drift.
 * (A boolean also avoids Date serialization questions for `dismissed`.)
 */
export const setupStatusSchema = z.object({
  /** Setup is an owner task. Everyone else never sees the guide. */
  canManage: z.boolean(),
  /** `workspace.setupGuideDismissedAt` is set. */
  dismissed: z.boolean(),

  hasBusinessProfile: z.boolean(),
  /** Whether to show the "Invite your team" step at all. */
  expectsTeam: z.boolean(),
  hasTeammates: z.boolean(),
  hasInvoiceSettings: z.boolean(),

  hasService: z.boolean(),
  hasPackage: z.boolean(),

  hasClient: z.boolean(),
  hasCommitment: z.boolean(),
  hasRequest: z.boolean(),

  hasSentInvoice: z.boolean(),
  hasActiveSubscription: z.boolean(),
})

export type SetupStatus = z.infer<typeof setupStatusSchema>

/**
 * Dev-only fixture for building the setup guide UI before `setup.status`
 * exists. Typed, so the compiler flags it when the real shape changes.
 * Flip flags to preview other states.
 */
export const mockSetupStatus: SetupStatus = {
  canManage: true,
  dismissed: false,
  hasBusinessProfile: false,
  expectsTeam: false,
  hasTeammates: false,
  hasInvoiceSettings: false,
  hasService: false,
  hasPackage: false,
  hasClient: false,
  hasCommitment: false,
  hasRequest: false,
  hasSentInvoice: false,
  hasActiveSubscription: false,
}
