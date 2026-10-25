export type Industry = {
  slug: string
  name: string
  supported: boolean
  workModel: "deliverable" | "session"
}

export const industries = [
  // MVP: Deliverable-based businesses
  {
    slug: "web_development",
    name: "Web Development",
    supported: true,
    workModel: "deliverable",
  },
  {
    slug: "web_design",
    name: "Web Design",
    supported: true,
    workModel: "deliverable",
  },
  {
    slug: "software_development",
    name: "Software Development",
    supported: true,
    workModel: "deliverable",
  },
  {
    slug: "game_development",
    name: "Game Development",
    supported: true,
    workModel: "deliverable",
  },
  {
    slug: "graphic_design",
    name: "Graphic Design",
    supported: true,
    workModel: "deliverable",
  },
  {
    slug: "illustration",
    name: "Illustration",
    supported: true,
    workModel: "deliverable",
  },
  {
    slug: "art_direction",
    name: "Art Direction",
    supported: true,
    workModel: "deliverable",
  },
  {
    slug: "photography",
    name: "Photography",
    supported: true,
    workModel: "deliverable",
  },

  // Planned: Creative and content services
  {
    slug: "videography",
    name: "Videography",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "animation",
    name: "Animation",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "writing_editing",
    name: "Writing / Editing",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "video_editing_production",
    name: "Video Editing / Production",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "music_production",
    name: "Music Production",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "audio_production",
    name: "Audio Production",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "translation_interpretation",
    name: "Translation / Interpretation",
    supported: false,
    workModel: "deliverable",
  },

  // Planned: Technical and advisory services
  {
    slug: "consulting",
    name: "Consulting",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "analytics",
    name: "Analytics",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "engineering",
    name: "Engineering",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "it_consulting",
    name: "IT Consulting",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "project_management",
    name: "Project Management",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "product_management",
    name: "Product Management",
    supported: false,
    workModel: "deliverable",
  },

  // Planned: Design and marketing
  {
    slug: "interior_design",
    name: "Interior Design",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "architecture",
    name: "Architecture",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "digital_marketing",
    name: "Digital Marketing",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "marketing",
    name: "Marketing",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "public_relations",
    name: "Public Relations",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "social_media_management",
    name: "Social Media Management",
    supported: false,
    workModel: "deliverable",
  },

  // Planned: Content and independent creators
  {
    slug: "artist",
    name: "Artist",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "painting",
    name: "Painting",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "influencer",
    name: "Influencer",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "podcasting",
    name: "Podcasting",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "you_tuber",
    name: "YouTuber",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "esports",
    name: "Esports",
    supported: false,
    workModel: "deliverable",
  },

  // Planned: Recruitment and HR
  {
    slug: "recruitment",
    name: "Recruitment",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "human_resources",
    name: "Human Resources",
    supported: false,
    workModel: "deliverable",
  },

  // Planned: Session-based businesses
  {
    slug: "teacher_tutor",
    name: "Teacher / Tutor",
    supported: false,
    workModel: "session",
  },
  {
    slug: "therapy_counseling",
    name: "Therapy / Counseling",
    supported: false,
    workModel: "session",
  },
  {
    slug: "coaching",
    name: "Coaching",
    supported: false,
    workModel: "session",
  },
  {
    slug: "fitness_wellness",
    name: "Fitness / Wellness",
    supported: false,
    workModel: "session",
  },
  {
    slug: "makeup_artist",
    name: "Makeup Artist",
    supported: false,
    workModel: "session",
  },
  {
    slug: "performing_arts",
    name: "Performing Arts",
    supported: false,
    workModel: "session",
  },
  {
    slug: "acting",
    name: "Acting",
    supported: false,
    workModel: "session",
  },
  {
    slug: "modeling",
    name: "Modeling",
    supported: false,
    workModel: "session",
  },
  {
    slug: "styling",
    name: "Styling",
    supported: false,
    workModel: "session",
  },
  {
    slug: "beautician",
    name: "Beautician",
    supported: false,
    workModel: "session",
  },
  {
    slug: "event_planning",
    name: "Event Planning",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "virtual_assistant",
    name: "Virtual Assistant",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "barber",
    name: "Barber",
    supported: false,
    workModel: "session",
  },
  {
    slug: "dj",
    name: "DJ",
    supported: false,
    workModel: "session",
  },
  {
    slug: "floral_design",
    name: "Floral Design",
    supported: false,
    workModel: "deliverable",
  },

  // Out of scope: Other business models
  {
    slug: "legal",
    name: "Legal Services",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "real_estate",
    name: "Real Estate",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "insurance",
    name: "Insurance",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "finance",
    name: "Finance",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "accounting_auditing",
    name: "Accounting / Auditing",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "e_commerce",
    name: "E-Commerce",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "retail",
    name: "Retail",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "sales",
    name: "Sales",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "customer_service",
    name: "Customer Service",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "medical",
    name: "Medical Services",
    supported: false,
    workModel: "session",
  },
  {
    slug: "dentist",
    name: "Dentistry",
    supported: false,
    workModel: "session",
  },
  {
    slug: "cleaning",
    name: "Cleaning",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "delivery_driving",
    name: "Delivery / Driving",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "baking_catering",
    name: "Baking / Catering",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "caregiving",
    name: "Caregiving",
    supported: false,
    workModel: "session",
  },
  {
    slug: "chef",
    name: "Chef",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "landscaping",
    name: "Landscaping",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "construction",
    name: "Construction",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "repair_services",
    name: "Repair Services",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "roofing",
    name: "Roofing",
    supported: false,
    workModel: "deliverable",
  },
  {
    slug: "carpenter",
    name: "Carpentry",
    supported: false,
    workModel: "deliverable",
  },
] as const satisfies readonly Industry[]

export type IndustrySlug = (typeof industries)[number]["slug"]

// Industries available during onboarding.
export const supportedIndustries = industries.filter(
  (industry) => industry.supported
)

// Industries not currently supported.
export const plannedIndustries = industries.filter(
  (industry) => !industry.supported
)

// Industries that may eventually require session-oriented workflows.
export const sessionBasedIndustries = industries.filter(
  (industry) => industry.workModel === "session"
)
