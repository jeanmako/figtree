import { Goal, Model, Stage } from "@figtree/modules/workspace/types"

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
    value: "protect_timelines",
    title: "Protect profitability and timelines",
    description:
      "Keep changes from quietly affecting your margins or deadlines.",
  },
  {
    value: "track_commitments",
    title: "Keep agreements and responsibilities clear",
    description:
      "Keep track of what was agreed and who is responsible for what.",
  },
]

export const STAGE_OPTIONS: { value: Stage; title: string }[] = [
  { value: "starting_new_business", title: "New business or idea" },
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
