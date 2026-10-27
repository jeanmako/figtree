export type Industry = {
  value: string
  title: string
  supported: boolean
}

/**
 * Workspace industries used during onboarding.
 *
 * `supported` indicates whether Accord's initial target market includes the
 * industry; it should not be used as an access-control rule. Actual MVP support
 * should be determined by service category and the workflow/capabilities needed.
 */
export const industries = [
  {
    value: "software_development",
    title: "Software Development",
    supported: true,
  },
  {
    value: "it_services",
    title: "IT Services",
    supported: true,
  },
  {
    value: "design_creative",
    title: "Design & Creative",
    supported: true,
  },
  {
    value: "marketing_advertising",
    title: "Marketing & Advertising",
    supported: true,
  },
  {
    value: "writing_content",
    title: "Writing & Content",
    supported: true,
  },
  {
    value: "photography_video",
    title: "Photography & Video",
    supported: true,
  },
  {
    value: "architecture",
    title: "Architecture",
    supported: false,
  },
  {
    value: "interior_design",
    title: "Interior Design",
    supported: false,
  },
  {
    value: "engineering",
    title: "Engineering",
    supported: false,
  },
  {
    value: "consulting",
    title: "Consulting",
    supported: false,
  },
  {
    value: "accounting_bookkeeping",
    title: "Accounting & Bookkeeping",
    supported: false,
  },
  {
    value: "legal_services",
    title: "Legal Services",
    supported: false,
  },
  {
    value: "event_planning",
    title: "Event Planning",
    supported: false,
  },
  {
    value: "virtual_assistance",
    title: "Virtual Assistance",
    supported: false,
  },
  {
    value: "coaching_training",
    title: "Coaching & Training",
    supported: false,
  },
  {
    value: "other",
    title: "Other",
    supported: true,
  },
] as const satisfies readonly Industry[]

export type IndustrySlug = (typeof industries)[number]["value"]

/** Industries included in Accord's initial target market. */
export const supportedIndustries = industries.filter(
  (industry) => industry.supported
)

export type SupportedIndustrySlug =
  (typeof supportedIndustries)[number]["value"]

/** Industries outside the initial target market. */
export const plannedIndustries = industries.filter(
  (industry) => !industry.supported
)
