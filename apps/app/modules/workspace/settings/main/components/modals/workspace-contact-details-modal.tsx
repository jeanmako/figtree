"use client"

import { useSelector } from "@tanstack/react-form"
import { useSettingsModal } from "@/modules/settings/hooks/create-modal-param"
import { Button } from "@figtree/ui/components/button"
import { DialogClose } from "@figtree/ui/components/dialog"
import { useAppForm } from "@figtree/ui/hooks/form-hook"
import { RemasteredModal } from "@figtree/ui/components/remastered-modal"
import { ChangeWorkspaceContactDetailsInput } from "@figtree/modules/workspace/types"
import { changeWorkspaceContactDetailsSchema } from "@figtree/modules/workspace/validators"
import { useWorkspaceGeneralUpdateMutation } from "../../hooks/workspace-general-update-mutation"
import { Spinner } from "@figtree/ui/components/spinner"

type Props = {
  contact: {
    contactEmail: string
    phone: string | null
  }
}

export const ContactDetailsModal = ({ contact }: Props) => {
  const update = useWorkspaceGeneralUpdateMutation()
  const { key, close } = useSettingsModal()

  const form = useAppForm({
    defaultValues: {
      contactEmail: contact.contactEmail,
      phone: contact.phone,
    } satisfies ChangeWorkspaceContactDetailsInput as ChangeWorkspaceContactDetailsInput,
    formId: "change-contact-details-form",
    validators: {
      onChange: changeWorkspaceContactDetailsSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        await update.mutateAsync({
          contactEmail: value.contactEmail,
          phone: value.phone,
        })
        close()
      } catch {}
    },
  })

  const submitting = useSelector(form.store, (s) => s.isSubmitting)
  const changed = useSelector(form.store, (s) => s.isDirty)

  const handleOpenChange = (open: boolean) => {
    if (open || submitting) return
    close()
    form.reset()
  }

  return (
    <RemasteredModal
      title="Edit contact details"
      className="w-140"
      open={key === "contact"}
      onOpenChange={handleOpenChange}
      disabled={submitting}
      footer={
        <>
          <DialogClose
            render={<Button variant="outline" disabled={submitting} />}
          >
            Cancel
          </DialogClose>
          <Button
            type="submit"
            form={form.formId}
            disabled={submitting || !changed}
          >
            {submitting ? "Saving…" : "Save"}
            {submitting && <Spinner />}
          </Button>
        </>
      }
    >
      <form
        id={form.formId}
        className="flex h-full w-full flex-col gap-y-3"
        onSubmit={(e) => {
          e.preventDefault()
          form.handleSubmit()
        }}
      >
        <form.AppField name="contactEmail">
          {(field) => (
            <field.Input
              id={`${form.formId}-${field.name}`}
              htmlFor={`${form.formId}-${field.name}`}
              label="Contact email"
              description="Clients reply to this address. It appears on proposals, invoices, and emails."
              placeholder="hello@yourbusiness.com"
              disabled={submitting}
            />
          )}
        </form.AppField>
        <form.AppField name="phone">
          {(field) => (
            <field.Input
              id={`${form.formId}-${field.name}`}
              htmlFor={`${form.formId}-${field.name}`}
              label="Phone"
              description="Shown to clients next to your email. Include the country code."
              placeholder="+1 555 123 4567"
              disabled={submitting}
            />
          )}
        </form.AppField>
      </form>
    </RemasteredModal>
  )
}
