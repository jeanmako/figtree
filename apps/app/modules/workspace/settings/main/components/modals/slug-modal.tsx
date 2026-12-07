"use client"

import { useState } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { TRPCClientError } from "@trpc/client"
import { useSelector } from "@tanstack/react-form"
import { useTRPC } from "@figtree/trpc/react"
import { useSettingsModal } from "@/modules/settings/hooks/create-modal-param"
import { Button } from "@figtree/ui/components/button"
import { Alert, AlertDescription } from "@figtree/ui/components/alert"
import { Icons } from "@figtree/ui/components/icons"
import { DialogClose } from "@figtree/ui/components/dialog"
import { useAppForm } from "@figtree/ui/hooks/form-hook"
import { RemasteredModal } from "@figtree/ui/components/remastered-modal"
import { changeSlugInputSchema } from "@figtree/modules/workspace/validators"
import type { ChangeSlugInput } from "@figtree/modules/workspace/types"
import { MIN_SLUG_LENGTH, MAX_SLUG_LENGTH } from "@figtree/lib/slugs"
import slugify from "@sindresorhus/slugify"
import { clientEnv } from "@figtree/shared/env/client"
import { useChangeSlugMutation } from "@/modules/workspace/settings/main/hooks/workspace-change-slug-mutation"
import { Spinner } from "@figtree/ui/components/spinner"

const APP_HOST = new URL(clientEnv.NEXT_PUBLIC_APP_URL).host // no protocol in the prefix

export function ChangeSlugModal({ slug }: { slug: string }) {
  const { key, close } = useSettingsModal()
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const changeSlug = useChangeSlugMutation(slug)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const form = useAppForm({
    defaultValues: {
      slug,
    } satisfies ChangeSlugInput as ChangeSlugInput,

    formId: "change-slug-form",
    asyncAlways: false,
    validators: {
      // Instant validation: length, format, reserved words
      onChange: changeSlugInputSchema,
      onChangeAsyncDebounceMs: 600,
      onChangeAsync: async ({ value }) => {
        // Rerun the schema validation to normalize the value and check length, format, and reserved words.
        // The schema already checks for reserved words, so we don't need to check RESERVED_SLUGS here.
        const parsed = changeSlugInputSchema.safeParse(value)
        if (!parsed.success) {
          return { fields: { slug: parsed.error.issues } }
        }

        // Already normalized by the schema's transform, so no second slugify().
        const nextSlug = parsed.data.slug

        // The current owner can always keep their own URL.
        if (nextSlug === slug) return undefined

        try {
          const { available } = await queryClient.fetchQuery(
            trpc.workspace.checkSlug.queryOptions(
              { slug: nextSlug },
              { staleTime: 0 }
            )
          )
          return available
            ? undefined
            : { fields: { slug: "That URL isn't available." } }
        } catch {
          // Fail open: a transient network error shouldn't block the user.
          // The CONFLICT handler in onSubmit is the authoritative backstop.
          return undefined
        }
      },
    },

    onSubmit: async ({ value }) => {
      const nextSlug = slugify(value.slug)

      if (nextSlug === slug) return

      setSubmitError(null)

      try {
        await changeSlug.mutateAsync({ slug: nextSlug })
      } catch (error) {
        // Handle the race condition: another workspace
        // may have claimed this slug after the availability check.
        if (
          error instanceof TRPCClientError &&
          error.data?.code === "CONFLICT"
        ) {
          setSubmitError("That URL isn't available.")
        } else {
          setSubmitError("Something went wrong. Please try again.")
        }
      }
    },
  })

  const submitting = useSelector(form.store, (s) => s.isSubmitting)
  const validating = useSelector(form.store, (s) => s.isValidating)
  const value = useSelector(form.store, (s) => s.values.slug)
  const parsed = changeSlugInputSchema.safeParse({ slug: value })
  const normalized = parsed.success ? parsed.data.slug : null
  const changed = normalized !== null && normalized !== slug
  const ready = changed && !validating && !submitting

  return (
    <RemasteredModal
      title="Change workspace URL"
      className="w-140"
      open={key === "slug"}
      onOpenChange={(open) => {
        if (open || submitting) return
        close()
        form.reset()
        setSubmitError(null)
      }}
      disabled={submitting}
      footer={
        <>
          <DialogClose
            render={<Button variant="outline" disabled={submitting} />}
          >
            Cancel
          </DialogClose>
          <Button type="submit" form={form.formId} disabled={!ready}>
            {submitting ? "Saving..." : "Save"}
            {submitting && <Spinner className="ml-2" />}
          </Button>
        </>
      }
    >
      <form
        id={form.formId}
        className="flex h-full w-full flex-col gap-y-3"
        onSubmit={(e) => {
          e.preventDefault()
          void form.handleSubmit()
        }}
      >
        <form.AppField
          name="slug"
          listeners={{
            onChange: () => setSubmitError(null),
            onBlur: ({ value, fieldApi }) => {
              const normalized = slugify(value)
              if (normalized && normalized !== value)
                fieldApi.setValue(normalized)
            },
          }}
        >
          {(field) => (
            <field.SlugInput
              addOn={`${APP_HOST}/`}
              id={`${form.formId}-${field.name}`}
              htmlFor={`${form.formId}-${field.name}`}
              label="Workspace URL"
              description={`Use ${MIN_SLUG_LENGTH}–${MAX_SLUG_LENGTH} lowercase letters, numbers, and single hyphens.`}
              disabled={submitting}
            />
          )}
        </form.AppField>

        {changed && validating && parsed.success && (
          <p className="text-sm text-quiet">Checking availability…</p>
        )}

        {submitError && (
          <Alert variant="error">
            <Icons.info aria-label="Error" />
            <AlertDescription>{submitError}</AlertDescription>
          </Alert>
        )}

        {ready && (
          <Alert variant="info">
            <Icons.info aria-label="Info" />
            <AlertDescription>
              Your workspace will move to {APP_HOST}/{normalized}. Links to the
              old URL will keep redirecting for your team, and the old URL stays
              reserved for this workspace.
            </AlertDescription>
          </Alert>
        )}
      </form>
    </RemasteredModal>
  )
}
