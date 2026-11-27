import { workspaceSettingsFormSchema } from "@figtree/modules/workspace/validators"
import { WorkspaceResponse } from "@figtree/db"

import { formOptions } from "@tanstack/react-form"
import { z } from "zod"

export type WorkspaceSettings = {
  name: string
  timezone: string
  fiscalYearStartMonth: number | null
  industry: WorkspaceResponse["industry"]
  engagementModel: WorkspaceResponse["engagementModel"]
  goals: WorkspaceResponse["goals"]
}

export type GeneralFormValues = z.infer<typeof workspaceSettingsFormSchema>

export const generalFormOptions = formOptions({
  defaultValues: {} as GeneralFormValues, // typing only; real defaults come from the server
})

export function toFormValues(w: WorkspaceSettings): GeneralFormValues {
  return {
    name: w.name,
    timezone: w.timezone,
    fiscalYearStartMonth: w.fiscalYearStartMonth ?? 1, // null means January
    industry: w.industry,
    engagementModel: w.engagementModel,
    goals: w.goals,
  }
}
