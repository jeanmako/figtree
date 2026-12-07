"use client"

import { useMemo } from "react"
import { useSelector } from "@tanstack/react-form"
import { useSettingsModal } from "@/modules/settings/hooks/create-modal-param"
import { Button } from "@figtree/ui/components/button"
import { Alert, AlertDescription } from "@figtree/ui/components/alert"
import { Icons } from "@figtree/ui/components/icons"
import { DialogClose } from "@figtree/ui/components/dialog"
import { useAppForm } from "@figtree/ui/hooks/form-hook"
import { RemasteredModal } from "@figtree/ui/components/remastered-modal"
import { CurrencyCode } from "@figtree/utils/constants/currencies"
import {
  makeChangeCurrencyFormSchema,
  ChangeCurrencyFormValues,
} from "@/modules/workspace/settings/main/schemas"
import { useChangeCurrencyMutation } from "@/modules/workspace/settings/main/hooks/workspace-change-currency-mutation"

export const ChangeCurrencyModal = ({
  currencyCode,
}: {
  currencyCode: CurrencyCode
}) => {
  const { mutateAsync } = useChangeCurrencyMutation()
  const { key, close } = useSettingsModal()
  const schema = useMemo(
    () => makeChangeCurrencyFormSchema(currencyCode),
    [currencyCode]
  )

  const form = useAppForm({
    defaultValues: {
      currencyCode,
      acknowledged: false,
    } satisfies ChangeCurrencyFormValues as ChangeCurrencyFormValues,
    formId: "change-currency-form",
    validators: {
      onChange: schema,
    },
    onSubmit: async ({ value }) => {
      try {
        await mutateAsync({
          currencyCode: value.currencyCode,
          acknowledged: true,
        })
        close()
      } catch {}
    },
  })

  const acknowledged = useSelector(form.store, (s) => s.values.acknowledged)
  const submitting = useSelector(form.store, (s) => s.isSubmitting)
  const changed = useSelector(
    form.store,
    (s) => s.values.currencyCode !== currencyCode
  )

  return (
    <RemasteredModal
      title="Change currency"
      className="w-140"
      open={key === "currency"}
      onOpenChange={(open) => {
        if (!open) close()
        form.reset()
      }}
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
            disabled={!changed || !acknowledged || submitting}
          >
            Save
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
        <form.AppField
          name="currencyCode"
          listeners={{
            // fresh acknowledgment is required when changing the currency
            onChange: ({ fieldApi }) =>
              fieldApi.form.setFieldValue("acknowledged", false),
          }}
        >
          {(field) => (
            <field.CurrencySelector
              id={`${form.formId}-${field.name}`}
              htmlFor={`${form.formId}-${field.name}`}
              label="Currency"
              disabled={submitting}
            />
          )}
        </form.AppField>
        <form.Subscribe
          selector={(s) => ({
            changed: s.values.currencyCode !== currencyCode,
            acknowledged: s.values.acknowledged,
            submitting: s.isSubmitting,
          })}
        >
          {({ changed }) => (
            <>
              {changed && <WarningBanner />}
              {changed && (
                <form.AppField name="acknowledged">
                  {(field) => (
                    <field.Checkbox
                      id={`${form.formId}-${field.name}`}
                      htmlFor={`${form.formId}-${field.name}`}
                      label="I understand the risk of changing the workspace currency."
                      disabled={submitting}
                    />
                  )}
                </form.AppField>
              )}
            </>
          )}
        </form.Subscribe>
      </form>
    </RemasteredModal>
  )
}

const WarningBanner = () => {
  return (
    <Alert variant="error">
      <Icons.info aria-label="Error" />
      <AlertDescription>
        Changing your currency only affects new records. Existing invoices and
        agreements keep the currency they were created in. Prices on your
        packages and services won't convert automatically, so review them
        afterward.
      </AlertDescription>
    </Alert>
  )
}
