"use client"

import { truncate } from "@figtree/utils/functions/truncate"
import {
  SignUpProvider,
  useSignUpContext,
} from "@/modules/auth/sign-up/components/sign-up-context"
import Link from "next/link"
import { SignUpEmailForm } from "@/modules/auth/sign-up/components/signup-email-form"
import { Heading } from "@figtree/ui/components/shared/heading"
import { HrSeparator } from "@figtree/ui/components/hr-separator"
import { SignUpOAuth } from "@/modules/auth/sign-up/components/signup-oauth"
import { VerifyEmailForm } from "./components/verify-email-form"
import { Card, CardContent } from "@figtree/ui/components/card"
import { Icons } from "@figtree/ui/components/icons"
import { Text } from "@figtree/ui/components/text"

export function SignUpPageClient() {
  return (
    <SignUpProvider initialValues={{ email: "", name: "", password: "" }}>
      <SignUpFlow />
    </SignUpProvider>
  )
}

const ExistingAccount = () => {
  return (
    <p className="text-center text-tiny font-semimedium text-quiet">
      Already have a Figtree account?&nbsp;
      <Link
        href="/login"
        className="inline-flex items-center text-primary hover:underline"
      >
        Log in
        <Icons.arrowRight className="ml-0.5 size-4.75" />
      </Link>
    </p>
  )
}

function ProviderSelect() {
  return (
    <>
      <Heading
        variant="lg"
        withGap={true}
        title="Create a Figtree account"
        description="Try Figtree for free. No credit card required."
        className="w-full"
      />
      <div className="flex flex-col items-start gap-y-2">
        <SignUpOAuth methods={["google", "github", "email"]} />
      </div>
      <HrSeparator />
      <ExistingAccount />
    </>
  )
}

function SignUp() {
  return (
    <>
      <Heading
        variant="lg"
        withGap={true}
        title="Create a Figtree account"
        description="Try Figtree for free. No credit card required."
        className="w-full"
      />
      <div className="mx-auto flex w-full max-w-sm flex-col">
        <SignUpEmailForm />
        <ExistingAccount />
      </div>
    </>
  )
}

function Verify() {
  const { formValues } = useSignUpContext()
  const { email } = formValues

  return (
    <>
      <div className="flex w-full flex-col">
        <Heading
          variant="lg"
          withGap={true}
          title="Check your email inbox"
          description={
            <Text
              as="p"
              variant={"bodyLg"}
              alignment={"start"}
              tone={"quiet"}
              fontWeight={"semibold"}
            >
              Enter the 6-digit code we sent to{" "}
              <strong
                className="font-semibold text-accent-foreground"
                title={email}
              >
                {truncate(email, 30)}
              </strong>
            </Text>
          }
          className="w-full"
        />
        <VerifyEmailForm />
      </div>
    </>
  )
}

const SignUpFlow = () => {
  const { step } = useSignUpContext()

  return (
    <Card className="min-h-155 w-full max-w-5xl border-0">
      <CardContent className="grid p-0 md:grid-cols-2">
        <div className="flex w-full flex-col items-start justify-between p-6 md:p-8">
          <Icons.logoWithText className="h-6 w-auto" />
          <div className="mx-auto my-4 flex w-full max-w-sm flex-col">
            <div className="mx-auto flex w-[95%] flex-col justify-center">
              {step === "provider" && <ProviderSelect />}
              {step === "signup" && <SignUp />}
              {step === "verify" && <Verify />}
            </div>
          </div>
          <div>
            <p className="text-xs font-semimedium">
              By proceeding, you agree to the Terms of Service and Privacy
              Policy
            </p>
          </div>
        </div>
        <div className="py-1.5 pr-1.5">
          <div className="h-full w-full rounded-lg bg-blue-700"></div>
        </div>
      </CardContent>
    </Card>
  )
}
