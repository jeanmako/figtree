"use client"

import { Button } from "@figtree/ui/components/button"
import { useRouter, useSearchParams } from "next/navigation"
import { loginSchema, LoginPayload } from "@figtree/shared/schemas/auth"
import { useLoginContext } from "@/modules/auth/login/components/login-context"
import { signIn } from "@figtree/auth/auth-client"
import { toastManager } from "@figtree/ui/components/toast"
import { useAppForm } from "@figtree/ui/hooks/form-hook"

export const LoginEmailForm = () => {
  const { clickedMethod } = useLoginContext()
  const router = useRouter()
  const searchParams = useSearchParams()
  const formId = "user-login-form"
  const callbackUrl = searchParams?.get("callbackUrl")

  const form = useAppForm({
    defaultValues: {
      email: "",
      password: "",
    } satisfies LoginPayload as LoginPayload,
    validators: {
      onSubmit: loginSchema,
    },
    onSubmit: async ({ value: payload }) => {
      await signIn.email(
        {
          email: payload.email,
          password: payload.password as string,
          callbackURL: callbackUrl || "/onboarding/workspace",
        },

        {
          onError: (error) => {
            if (error.error.code === "EMAIL_NOT_VERIFIED") {
              toastManager.add({
                title: "Email not verified",
                description: "Please verify your email before signing in.",
                type: "error",
              })
            }
            toastManager.add({
              title: error.error.message || "Failed to sign in",
            })
          },
          onSuccess: () => {
            router.push("/onboarding")
          },
        }
      )
    },
  })

  const password = form.getFieldValue("password")

  return (
    <div>
      <form
        id={formId}
        onSubmit={(e) => {
          e.preventDefault()
          form.handleSubmit()
        }}
        className="space-y-4"
        autoFocus={false}
      >
        <div className="flex flex-col items-start gap-y-2.5">
          <form.AppField name="email">
            {(field) => (
              <field.Input
                id={`${formId}-${field.name}`}
                placeholder="Enter your email..."
              />
            )}
          </form.AppField>
          <form.AppField name="password">
            {(field) => (
              <field.Password
                id={`${formId}-${field.name}`}
                placeholder="Enter your password..."
              />
            )}
          </form.AppField>
        </div>
        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={clickedMethod && clickedMethod !== "email"}
        >
          {`Continue with ${password ? "password" : "email"}`}
        </Button>
      </form>
    </div>
  )
}
