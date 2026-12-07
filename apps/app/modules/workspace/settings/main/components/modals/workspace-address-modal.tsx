"use client"

import { toastManager } from "@figtree/ui/components/toast"
import { DialogClose } from "@figtree/ui/components/dialog"
import { RemasteredModal } from "@figtree/ui/components/remastered-modal"
import { Alert, AlertDescription } from "@figtree/ui/components/alert"
import { useSettingsModal } from "@/modules/settings/hooks/create-modal-param"
import { Button } from "@figtree/ui/components/button"
import { useAppForm } from "@figtree/ui/hooks/form-hook"
import {
  AddressTypeInput,
  WorkspaceGeneralSettings,
} from "@figtree/modules/workspace/types"
import { addressFormSchema } from "@/modules/workspace/settings/main/schemas"
import { formatAddress } from "@/modules/workspace/settings/main/misc"
import { Text } from "@figtree/ui/components/text"
import { useWorkspaceGeneralUpdateMutation } from "../../hooks/workspace-general-update-mutation"
import { TRPCClientError } from "@trpc/client"
import { useSelector } from "@tanstack/react-form"
import { Spinner } from "@figtree/ui/components/spinner"

type Props = {
  workspace: WorkspaceGeneralSettings
}

type AddressFormValues = AddressTypeInput & {
  sameAsLegal?: boolean
}

function toPayload(v: AddressFormValues): AddressTypeInput | null {
  if (v.sameAsLegal) return null
  const address2 = v.address2?.trim()
  const province = v.province?.trim()
  return {
    address1: v.address1.trim(),
    ...(address2 && { address2 }),
    city: v.city.trim(),
    ...(province && { province }),
    ...(v.postalCode && { postalCode: v.postalCode.trim() }),
    countryCode: v.countryCode,
  }
}

function hasAddress(a: AddressTypeInput | null | undefined) {
  return Boolean(a?.address1)
}

function toFormValues(w: WorkspaceGeneralSettings): AddressFormValues {
  const legal = w.businessDetails?.address
  const own = w.address
  const source = own ?? legal // unchecking "same as legal" starts from a copy
  return {
    sameAsLegal: own === null && hasAddress(legal),
    address1: source?.address1 ?? "",
    address2: source?.address2 ?? "",
    city: source?.city ?? "",
    province: source?.province ?? "",
    postalCode: source?.postalCode ?? "",
    countryCode: source?.countryCode ?? w.regional.countryCode,
  }
}

export const WorkspaceAddressModal = ({ workspace }: Props) => {
  const { key, close } = useSettingsModal()
  const update = useWorkspaceGeneralUpdateMutation()

  const legal = workspace.businessDetails?.address
  const hasLegal = hasAddress(legal)

  const initialValues = toFormValues(workspace)
  const initialPayload = JSON.stringify(toPayload(initialValues))

  const ADDRESS_TOAST = "settings-address"

  const form = useAppForm({
    defaultValues: initialValues,
    formId: "edit-workspace-address-form",
    validators: {
      onSubmit: addressFormSchema,
    },
    onSubmit: async ({ value, formApi }) => {
      const address = toPayload(value)
      if (JSON.stringify(address) === initialPayload) {
        close() // nothing to save
        return
      }
      try {
        const saved = await update.mutateAsync({ address })
        toastManager.add({
          id: ADDRESS_TOAST,
          type: "success",
          title: "Business address saved",
        })
        formApi.reset(toFormValues(saved))
        close()
      } catch (error) {
        const forbidden =
          error instanceof TRPCClientError && error.data?.code === "FORBIDDEN"
        toastManager.add({
          id: ADDRESS_TOAST,
          type: "error",
          priority: "high",
          title: forbidden
            ? "Only workspace owners and admins can edit the business address."
            : "Couldn't save the business address. Try again.",
        })
      }
    },
  })

  const submitting = useSelector(form.store, (s) => s.isSubmitting)
  const values = useSelector(form.store, (s) => s.values)

  // Determine if the form is dirty by comparing the current payload with the initial payload
  const dirty = JSON.stringify(toPayload(values)) !== initialPayload

  const handleOpenChange = (open: boolean) => {
    if (open || submitting) return
    close()
    form.reset()
  }

  return (
    <RemasteredModal
      title="Edit workspace address"
      className="w-140"
      open={key === "address"}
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
            disabled={!dirty || submitting}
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
        <Text variant="bodyMd" fontWeight="regular" tone="quiet">
          Shown to clients on your client portal and in emails. Invoices and
          agreements use your legal address.
        </Text>
        <form.AppField name="sameAsLegal">
          {(field) => (
            <field.Checkbox // adapt to your checkbox field component
              id={`${form.formId}-${field.name}`}
              htmlFor={`${form.formId}-${field.name}`}
              label="Same as legal address"
              disabled={!hasLegal || submitting}
              description={
                hasLegal
                  ? undefined
                  : "Add your business details first, or enter a different address below."
              }
            />
          )}
        </form.AppField>

        <form.Subscribe selector={(s) => s.values.sameAsLegal}>
          {(sameAsLegal) =>
            sameAsLegal ? (
              <Alert>
                <AlertDescription>{formatAddress(legal)}</AlertDescription>
              </Alert>
            ) : (
              <>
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
              </>
            )
          }
        </form.Subscribe>
      </form>
    </RemasteredModal>
  )
}
