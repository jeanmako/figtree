import z from "zod"

import {
  businessStageEnum,
  onboardingGoalEnum,
  engagementModelEnum,
  workspaceStatusEnum,
  industryEnum,
  WorkspaceUpdateInput,
  WorkspaceResponse,
  AddressType,
  BusinessEntityResponse,
} from "@figtree/db/schemas"
import { MaskedField } from "../../shared/types"
import { createWorkspaceOutputSchema } from "../validators/outputs"
import { addressSchema } from "../../shared/validators/primitives"
import { changeWorkspaceContactDetailsSchema } from "../validators/index"
import {
  changeCurrencyInputSchema,
  changeSlugInputSchema,
  updateWorkspaceProfileSchema,
  updateWorkspaceWithOrgSchema,
} from "../validators"
import { CurrencyCode } from "@figtree/location/currencies"
import { CountryCode } from "@figtree/location/countries"

export const BusinessStage = businessStageEnum.enumValues
export type Stage = (typeof BusinessStage)[number]
export const OnboardingGoal = onboardingGoalEnum.enumValues
export type Goal = (typeof OnboardingGoal)[number]
export const EngagementModel = engagementModelEnum.enumValues
export type Model = (typeof EngagementModel)[number]
export const WorkspaceStatus = workspaceStatusEnum.enumValues
export const WorkspaceIndustry = industryEnum.enumValues
export type Industry = (typeof WorkspaceIndustry)[number]

export type WorkspaceCreateOutput = z.output<typeof createWorkspaceOutputSchema>

export type Workspace = Omit<WorkspaceResponse, "archivedAt" | "metadata"> & {
  name: string
  slug: string
  logo: string | null
}

export type PublicWorkspace = Pick<
  Workspace,
  | "id"
  | "name"
  | "slug"
  | "logo"
  | "status"
  | "timezone"
  | "currencyCode"
  | "countryCode"
  | "setupRequired"
> & {
  isAccountOwner: boolean
}

export type WorkspaceSettings = Omit<
  Workspace,
  | "id"
  | "status"
  | "accountOwnerId"
  | "metadata"
  | "email"
  | "setupRequired"
  | "businessStage"
  | "createdAt"
  | "updatedAt"
  | "archivedAt"
>

export type BusinessEntity = Omit<
  BusinessEntityResponse,
  "id" | "createdAt" | "updatedAt" | "workspaceId" | "archived" | "primary"
> | null

export type WorkspaceGeneralSettings = {
  profile: {
    name: string
    slug: string
    logo: string | null
    description: string | null
    industry: Workspace["industry"]
  }
  contact: {
    email: string
    contactEmail: string
    phone: string | null
    website: string | null
  }
  address: AddressType | null
  regional: {
    currencyCode: CurrencyCode
    countryCode: CountryCode
    timezone: string
    fiscalYearStartMonth: number | null
  }
  // The primary legal entity. null until one exists.
  businessDetails: null | {
    id: string
    legalName: string
    businessType: string
    address: AddressType
    registrationNumber: MaskedField
    taxRegistrationNumber: MaskedField
  }
  // UI hints only. The services enforce everything.
  permissions: { isAccountOwner: boolean; canChangeCurrency: boolean }
}

export type AddressTypeInput = z.infer<typeof addressSchema>

export type UpdateWorkspaceWithOrgInput = z.infer<
  typeof updateWorkspaceWithOrgSchema
>

export type UpdateWorkspaceProfileInput = z.infer<
  typeof updateWorkspaceProfileSchema
>

export type ChangeCurrencyInput = z.infer<typeof changeCurrencyInputSchema>

export type ChangeSlugInput = z.infer<typeof changeSlugInputSchema>

export type ChangeWorkspaceContactDetailsInput = z.infer<
  typeof changeWorkspaceContactDetailsSchema
>

// Does not include fields that are handled by Better Auth

export type UpdateWorkspaceInput = Partial<
  Omit<WorkspaceUpdateInput, "archivedAt" | "status">
>
