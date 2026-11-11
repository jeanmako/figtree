"use client"

import { useAppForm } from "@figtree/ui/hooks/form-hook"
import { type ComponentProps, type ComponentType, useState } from "react"
import {
  GoalsClient,
  StageClient,
  ModelClient,
  IndustryClient,
  DetailsClient,
} from "@/modules/workspace/onboarding/components/steps"
import { useOnboardingProgress } from "@/modules/workspace/onboarding/hooks/use-onboarding-progress"
import type { WorkspaceSubstep } from "@/modules/workspace/onboarding/lib/substeps"
import {
  toWizardValues,
  wizardFormOpts,
  wizardSchema,
} from "@/modules/workspace/onboarding/lib/wizard"
import { useTRPC } from "@figtree/trpc/react"
import { useMutation } from "@tanstack/react-query"
import { toastManager } from "@figtree/ui/components/toast"
import { getSession } from "@figtree/auth/auth-client"
import { useRouter } from "next/navigation"

type StepProps = ComponentProps<typeof GoalsClient>

const SUBSTEPS: Record<WorkspaceSubstep, ComponentType<StepProps>> = {
  stage: StageClient,
  industry: IndustryClient,
  model: ModelClient,
  goals: GoalsClient,
  details: DetailsClient,
}

export function WorkspaceOnboarding() {
  const { substep, answers } = useOnboardingProgress()
  const trpc = useTRPC()
  const router = useRouter()
  const createWorkspace = useMutation(
    trpc.workspace.create.mutationOptions({
      onError: (error) =>
        toastManager.add({ type: "error", title: error.message }),
    })
  )

  // Frozen at mount: later URL changes must not reset what the user typed
  const [initialValues] = useState(() => toWizardValues(answers))

  const form = useAppForm({
    ...wizardFormOpts,
    defaultValues: initialValues,
    onSubmit: async ({ value }) => {
      const payload = wizardSchema.safeParse(value)

      if (!payload.success) {
        toastManager.add({
          type: "error",
          title:
            payload.error.issues[0]?.message ?? "Please check your details",
        })
        return
      }

      const workspace = await createWorkspace
        .mutateAsync(payload.data)
        .catch(() => null)
      if (!workspace) return

      // Refresh the session to include the new workspace in the session
      await getSession({ query: { disableCookieCache: true } })
      router.replace(`/${workspace.slug}`)
    },
  })

  const Substep = SUBSTEPS[substep]
  return <Substep form={form} />
}
