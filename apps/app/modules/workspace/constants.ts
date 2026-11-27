import type { WorkspaceResponse } from "@figtree/db"

type Industry = WorkspaceResponse["industry"]
type Goal = WorkspaceResponse["goals"][number]
type Model = WorkspaceResponse["engagementModel"][number]

export const GOAL_LABELS = {
  prevent_scope_creep: "Prevent scope creep",
  clarify_scope: "Clarify scope",
  manage_change_requests: "Manage change requests",
  protect_profitability: "Protect profitability",
  track_commitments: "Track commitments",
} satisfies Record<Goal, string>

export const MODEL_LABELS = {
  fixed_scope: "Fixed scope",
  time_and_materials: "Time and materials",
  retainer: "Retainer",
} satisfies Record<Model, string>

export const INDUSTRY_LABELS = {
  software_development: "Software development",
  it_services: "IT services",
  design_creative: "Design and creative",
  marketing_advertising: "Marketing and advertising",
  writing_content: "Writing and content",
  photography_video: "Photography and video",
  architecture: "Architecture",
  interior_design: "Interior design",
  engineering: "Engineering",
  consulting: "Consulting",
  accounting_bookkeeping: "Accounting and bookkeeping",
  legal_services: "Legal services",
  event_planning: "Event planning",
  virtual_assistance: "Virtual assistance",
  coaching_training: "Coaching and training",
  other: "Other",
} satisfies Record<Industry, string>

const toOptions = <T extends string>(labels: Record<T, string>) =>
  (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }))

export const GOAL_OPTIONS = toOptions(GOAL_LABELS)
export const MODEL_OPTIONS = toOptions(MODEL_LABELS)
export const INDUSTRY_OPTIONS = toOptions(INDUSTRY_LABELS)

export const MONTH_OPTIONS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
].map((label, i) => ({ value: i + 1, label }))

function offsetLabel(timeZone: string) {
  return (
    new Intl.DateTimeFormat("en", { timeZone, timeZoneName: "shortOffset" })
      .formatToParts(new Date())
      .find((p) => p.type === "timeZoneName")?.value ?? ""
  )
}

export function getTimeZoneOptions() {
  const zones = Intl.supportedValuesOf("timeZone")
  if (!zones.includes("UTC")) zones.unshift("UTC") // your DB default isn't in the list
  return zones.map((value) => ({
    value,
    label: `${value.replaceAll("_", " ")} (${offsetLabel(value)})`,
  }))
}

export function currencyLabel(code: string) {
  const upper = code.toUpperCase()
  const name =
    new Intl.DisplayNames(["en"], { type: "currency" }).of(upper) ?? upper
  const symbol = new Intl.NumberFormat("en", {
    style: "currency",
    currency: upper,
  })
    .formatToParts(0)
    .find((p) => p.type === "currency")?.value
  return `${name} (${upper}${symbol ? ` ${symbol}` : ""})`
}
