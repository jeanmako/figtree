import { Goal, Model, Stage } from "@figtree/modules/workspace/types"
import {
  supportedIndustries,
  SupportedIndustrySlug,
} from "@figtree/utils/constants/industries"
import { WizardValues } from "./wizard"
import {
  CreateWorkspaceInput,
  createWorkspaceInputSchema,
} from "@figtree/modules/workspace/validators"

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
