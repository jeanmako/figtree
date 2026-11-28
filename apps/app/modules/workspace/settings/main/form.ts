import { workspaceSettingsFormSchema } from "@figtree/modules/workspace/validators"
import { WorkspaceGeneralSettings } from "@figtree/modules/workspace/types"

import { formOptions } from "@tanstack/react-form"
import { z } from "zod"

export type GeneralFormValues = z.infer<typeof workspaceSettingsFormSchema>

export type GeneralSettingsData = WorkspaceGeneralSettings

export const generalFormOptions = formOptions({
  defaultValues: {} as GeneralFormValues, // typing only; real defaults come from the server
  formId: "general-settings-form",
})

export function toFormValues(w: GeneralSettingsData): GeneralFormValues {
  return {
    name: w.profile.name,
    website: w.contact.website ?? "", // inputs need strings; "" means none
    timezone: w.regional.timezone,
    fiscalYearStartMonth: w.regional.fiscalYearStartMonth ?? 1, // null means January
  }
}
