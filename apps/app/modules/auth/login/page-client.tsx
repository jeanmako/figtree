"use client"

import { LoginEmailForm } from "@/modules/auth/login/components/forms/login-email-form"
import { Heading } from "@figtree/ui/components/shared/heading"
import { HrSeparator } from "@figtree/ui/components/hr-separator"
import Link from "next/link"
import { LoginOAuth } from "@/modules/auth/login/components/login-oauth"
import { AuthMethods, authMethods } from "@figtree/auth/types"
import { Card, CardContent } from "@figtree/ui/components/card"
import { Text } from "@figtree/ui/components/text"
import { Icons } from "@figtree/ui/components/icons"
import { useAppForm } from "@figtree/ui/hooks/form-hook"
import { loginFormOpts } from "./components/forms/shared-form"
import { signIn } from "@figtree/auth/auth-client"
import { toastManager } from "@figtree/ui/components/toast"
import { useRouter, useSearchParams } from "next/navigation"
import { useLoginContext } from "./components/login-context"

export function LoginPageClient({
  methods = [...authMethods],
}: Readonly<{
  methods?: AuthMethods[]
}>) {
  const { clickedMethod } = useLoginContext()
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams?.get("callbackUrl")
  const form = useAppForm({
    ...loginFormOpts,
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

  const pending = form.state.isSubmitting
  return (
    <Card className="w-full max-w-100 border-0">
      <CardContent className="px-5 pt-4">
        <div className="flex w-full flex-col">
          <Heading
            variant="lg"
            withGap={true}
            title="Log in"
            description="Continue to Figtree"
            className="w-full"
          />
          <div className="flex w-full flex-col">
            <LoginEmailForm
              form={form}
              pending={pending}
              disabled={clickedMethod && clickedMethod !== "email"}
            />
            <HrSeparator />
            <div className="mb-4 grid w-full grid-cols-2 gap-x-2">
              <LoginOAuth methods={methods} disabled={pending} />
            </div>
            <Text as="p" variant="headingSm" tone="quiet" fontWeight="medium">
              New to Figtree?{" "}
              <Link
                href="/signup"
                className="inline-flex items-center text-link transition-colors duration-300 hover:text-link-hover"
              >
                Get started
                <Icons.arrowRight className="ml-0.5 size-4" />
              </Link>
            </Text>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
