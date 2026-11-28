import { workspaceSettingsFormSchema } from "@figtree/modules/workspace/validators"

import { formOptions } from "@tanstack/react-form"
import { z } from "zod"

export type WorkspaceSettings = {
  name: string
  website: string | null
  timezone: string
  fiscalYearStartMonth: number | null
  // industry: WorkspaceResponse["industry"]
  // engagementModel: WorkspaceResponse["engagementModel"]
  // goals: WorkspaceResponse["goals"]
}

export type GeneralFormValues = z.infer<typeof workspaceSettingsFormSchema>

export const generalFormOptions = formOptions({
  defaultValues: {} as GeneralFormValues, // typing only; real defaults come from the server
  formId: "general-settings-form",
})

export function toFormValues(w: WorkspaceSettings): GeneralFormValues {
  return {
    name: w.name,
    website: w.website,
    timezone: w.timezone,
    fiscalYearStartMonth: w.fiscalYearStartMonth ?? 1, // null means January
    // industry: w.industry,
    // engagementModel: w.engagementModel,
    // goals: w.goals,
  }
}
