import { z } from "zod"

import { WorkspaceUpdateSchema } from "@figtree/db/schemas"
import {
  BusinessStage,
  EngagementModel,
  OnboardingGoal,
  WorkspaceIndustry,
} from "../types"
import { countryCodes } from "@figtree/utils/constants/countries"
import { currencyCodes } from "@figtree/utils/constants/currencies"
import {
  emailField,
  httpsUrl,
  optionalHttpsUrl,
  optionalText,
  slugSchema,
  text,
} from "../../shared/validators"
import { MAX_SLUG_LENGTH } from "@figtree/lib/slugs"

function isValidTimeZone(tz: string) {
  try {
    new Intl.DateTimeFormat("en", { timeZone: tz })
    return true
  } catch {
    return false
  }
}

export const createWorkspaceWithOrgNameSchema = z.object({
  name: z.string().nonempty({ error: "The name is required" }),
  countryCode: z.enum(countryCodes, { error: "Please select a country" }),
})
export const stageSchema = z.object({
  businessStage: z.enum(BusinessStage, { error: "Please select an option" }),
})
export const goalsSchema = z.object({
  goals: z.array(z.enum(OnboardingGoal)).min(1, "Select at least one goal"),
})
export const modelSchema = z.object({
  engagementModel: z
    .array(z.enum(EngagementModel))
    .min(1, "Select at least one engagement model"),
})
export const industrySchema = z.object({
  industry: z.enum(WorkspaceIndustry, {
    error: "Please select an industry",
  }),
})

export const createWorkspaceInputSchema = z.object({
  name: z.string().nonempty({ error: "The name is required" }),
  workspace: z.object({
    countryCode: z.enum(countryCodes, { error: "Please select a country" }),
    businessStage: z.enum(BusinessStage, { error: "Please select an option" }),
    goals: z.array(z.enum(OnboardingGoal)).min(1, "Select at least one goal"),
    engagementModel: z
      .array(z.enum(EngagementModel))
      .min(1, "Select at least one engagement model"),
    industry: z.enum(WorkspaceIndustry, {
      error: "Please select an industry",
    }),
  }),
})

export const updateWorkspaceWithOrgSchema = WorkspaceUpdateSchema.omit({
  archivedAt: true,
  status: true,
})
  .extend({
    name: z.string().trim().min(3).max(48),
    logo: httpsUrl.nullish(),
  })
  .partial()
  .refine((v) => Object.keys(v).length > 0, "Nothing to update")

export const updateWorkspaceProfileSchema = z
  .strictObject({
    // Better Auth organization
    name: z.string().trim().min(3).max(48),
    // our workspace table
    website: httpsUrl.nullish(),
  })
  .partial()
  .refine((v) => Object.keys(v).length > 0, "Nothing to update")

const fields = {
  name: z.string().trim().min(2, "Enter at least 2 characters").max(80),
  website: optionalHttpsUrl,
  timezone: z.string().refine(isValidTimeZone, "Choose a valid time zone"),
  fiscalYearStartMonth: z.number().int().min(1).max(12),
  /**
   * For now removed from the user-configurable settings until they earn a place to be there.
  industry: z.enum(WorkspaceIndustry),
  engagementModel: z.array(z.enum(EngagementModel)).min(1, "Pick at least one"),
  goals: z.array(z.enum(OnboardingGoal)).min(1, "Pick at least one"),
  */
}

export const workspaceSettingsFormSchema = z.object(fields)

export const changeCurrencyInputSchema = z.strictObject({
  currencyCode: z.enum(currencyCodes), // check against a real ISO 4217 list
  // The risk-warning checkbox, enforced here too
  acknowledged: z.literal(true, { error: "Confirm you understand the impact" }),
})

export const changeSlugInputSchema = z.strictObject({ slug: slugSchema })

// Lookup only: no format rules, because an old slug may predate today's rules
export const resolveSlugInputSchema = z.strictObject({
  slug: z.string().trim().toLowerCase().min(1).max(MAX_SLUG_LENGTH),
})

export const changeWorkspaceContactDetailsSchema = z.strictObject({
  contactEmail: emailField,
  phone: z.string().trim().max(20).nullable(),
})

/**
 * TODO: Later move to a schema that can filter countries that require state/province, and postal code.
 * To filter through the countries registry.
 * Details saved inside the Address_requirements.txt file.
 */

export const addressSchema = z.strictObject({
  address1: text(200),
  address2: optionalText(200),
  city: text(100),
  province: optionalText(100),
  postalCode: optionalText(20),
  countryCode: z.enum(countryCodes, { error: "Please select a country" }),
})

export type CreateWorkspaceInput = z.infer<typeof createWorkspaceInputSchema>
