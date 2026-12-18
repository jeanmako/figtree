import { DialogClose } from "@figtree/ui/components/dialog"
import { RemasteredModal } from "@figtree/ui/components/remastered-modal"
import { useSettingsModal } from "@/modules/settings/hooks/create-modal-param"
import { Button } from "@figtree/ui/components/button"
import { useAppForm } from "@figtree/ui/hooks/form-hook"
import { addressFormSchema } from "../../schemas"
import { useSelector } from "@tanstack/react-form"
import { Spinner } from "@figtree/ui/components/spinner"
import { Text } from "@figtree/ui/components/text"

export const BusinessDetailsModal = () => {
  const { key, close } = useSettingsModal()

  const form = useAppForm({
    defaultValues: {},
    formId: "edit-business-details-form",
    validators: {
      onSubmit: addressFormSchema,
    },
    onSubmit: async ({ value, formApi }) => {},
  })
  const submitting = useSelector(form.store, (s) => s.isSubmitting)
  const values = useSelector(form.store, (s) => s.values)
  const handleOpenChange = (open: boolean) => {
    if (open || submitting) return
    close()
    form.reset()
  }
  return (
    <RemasteredModal
      title="Edit workspace address"
      className="w-2xl"
      open={key === "biz_details"}
      onOpenChange={handleOpenChange}
      disabled={submitting}
      footer={
        <>
          <DialogClose
            render={<Button variant="outline" disabled={submitting} />}
          >
            Cancel
          </DialogClose>
          <Button type="submit" form={form.formId} disabled={submitting}>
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
        <Text variant="bodyMd" fontWeight="regular" tone="quiet">
          Shown to clients on your client portal and in emails. Invoices and
          agreements use your legal address.
        </Text>

        <form.AppField name="countryCode">
          {(field) => (
            <field.CountrySelector
              label="Country or region"
              id={`${form.formId}-${field.name}`}
              htmlFor={`${form.formId}-${field.name}`}
              placeholder="Select a country or region"
              disabled={submitting}
            />
          )}
        </form.AppField>
        <form.AppField name="address1">
          {(field) => (
            <field.Input
              label="Address"
              id={`${form.formId}-${field.name}`}
              htmlFor={`${form.formId}-${field.name}`}
              disabled={submitting}
            />
          )}
        </form.AppField>
        <form.AppField name="address2">
          {(field) => (
            <field.Input
              label="Apartment, suite, etc."
              id={`${form.formId}-${field.name}`}
              htmlFor={`${form.formId}-${field.name}`}
              disabled={submitting}
            />
          )}
        </form.AppField>
        <div className="flex basis-1/3 flex-row items-start gap-x-3">
          <form.AppField name="city">
            {(field) => (
              <field.Input
                label="City"
                id={`${form.formId}-${field.name}`}
                htmlFor={`${form.formId}-${field.name}`}
                disabled={submitting}
              />
            )}
          </form.AppField>
          <form.AppField name="province">
            {(field) => (
              <field.Input
                label="Province"
                id={`${form.formId}-${field.name}`}
                htmlFor={`${form.formId}-${field.name}`}
                disabled={submitting}
              />
            )}
          </form.AppField>
          <form.AppField name="postalCode">
            {(field) => (
              <field.Input
                label="Postal code"
                id={`${form.formId}-${field.name}`}
                htmlFor={`${form.formId}-${field.name}`}
                disabled={submitting}
              />
            )}
          </form.AppField>
        </div>
      </form>
    </RemasteredModal>
  )
}
