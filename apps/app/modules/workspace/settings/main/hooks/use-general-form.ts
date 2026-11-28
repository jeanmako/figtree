"use client"

import { useMemo, useState } from "react"
import { useSelector } from "@tanstack/react-form"
import { useAppForm } from "@figtree/ui/hooks/form-hook"
import { useSaveBar } from "@/modules/settings/hooks/save-bar-context"
import { useWorkspaceGeneralUpdateMutation } from "@/modules/workspace/settings/main/hooks/workspace-general-update-mutation.ts"
import { toastManager } from "@figtree/ui/components/toast"
import { toFormValues, WorkspaceSettings } from "../form"
import { diffValues } from "@/modules/settings/lib/diff-values"
import { workspaceSettingsFormSchema } from "@figtree/modules/workspace/validators"

const SAVE_TOAST = "settings-save"
const DISCARD_TOAST = "settings-discard"

export function useGeneralSettingsForm(workspace: WorkspaceSettings) {
  const toast = toastManager
  const update = useWorkspaceGeneralUpdateMutation()
  const [baseline, setBaseline] = useState(() => toFormValues(workspace))

  const form = useAppForm({
    defaultValues: baseline,
    validators: { onChange: workspaceSettingsFormSchema },
    onSubmit: async ({ value, formApi }) => {
      const patch = diffValues(value, baseline)
      if (Object.keys(patch).length === 0) return
      try {
        const saved = await update.mutateAsync(patch)
        const next = toFormValues({
          name: saved.name,
          website: saved.website,
          timezone: saved.timezone,
          fiscalYearStartMonth: saved.fiscalYearStartMonth,
        })
        setBaseline(next)
        formApi.reset(next)
        toast.add({ id: SAVE_TOAST, type: "success", title: "Changes saved" })
      } catch (error) {
        toast.add({
          id: SAVE_TOAST,
          type: "error",
          priority: "high",
          title: "Couldn't save changes",
          // description: getErrorMessage(error),
          actionProps: {
            children: "Try again",
            onClick: () => void formApi.handleSubmit(),
          },
        })
      }
    },
  })

  const values = useSelector(form.store, (s) => s.values)
  const saving = useSelector(form.store, (s) => s.isSubmitting)

  const dirty = useMemo(
    () => Object.keys(diffValues(values, baseline)).length > 0,
    [values, baseline]
  )

  useSaveBar({
    dirty,
    saving,
    onSave: () => void form.handleSubmit(),
    onDiscard: () => {
      const discarded = diffValues(form.state.values, baseline)
      form.reset(baseline)
      toast.add({
        id: DISCARD_TOAST,
        title: "Changes discarded",
        timeout: 8000,
        actionProps: {
          children: "Undo",
          onClick: () => {
            for (const [key, value] of Object.entries(discarded)) {
              form.setFieldValue(key as never, value as never)
            }
            toast.close(DISCARD_TOAST)
          },
        },
      })
    },
  })

  return form
}
