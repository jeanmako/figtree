"use client"

import { signIn } from "@figtree/auth/auth-client"
import { useSearchParams } from "next/navigation"
import { Icons } from "@figtree/ui/components/icons"
import { AuthActionButton } from "@/components/auth/auth-action-button"
import { AuthMethods } from "@figtree/shared/schemas/auth"
import { useEffect, useState } from "react"
import { Spinner } from "@figtree/ui/components/spinner"
import { useSignUpContext } from "./sign-up-context"
import { Button } from "@figtree/ui/components/button"

export const SignUpOAuth = ({
  methods,
  disabled,
}: {
  methods: AuthMethods[]
  disabled?: boolean
}) => {
  const searchParams = useSearchParams()
  const next = searchParams?.get("next")
  const [clickedGoogle, setClickedGoogle] = useState(false)
  const [clickedGithub, setClickedGithub] = useState(false)
  const { setStep } = useSignUpContext()

  useEffect(() => {
    // when leave page, reset state
    return () => {
      setClickedGoogle(false)
      setClickedGithub(false)
    }
  }, [])

  return (
    <>
      {methods.includes("email") && (
        <Button
          variant="secondary"
          size="2xl"
          className="relative w-full"
          onClick={() => setStep("signup")}
          disabled={disabled}
        >
          <Icons.email />
          Sign up with email
        </Button>
      )}
      {methods.includes("google") && (
        <AuthActionButton
          action={async () => {
            setClickedGoogle(true)
            await signIn.social({
              provider: "google",
              ...(next && next.length > 0 ? { callbackURL: next } : {}),
            })
            return { error: null }
          }}
          disabled={disabled}
        >
          <Icons.google />
          Sign up with Google
          {clickedGoogle && <Spinner />}
        </AuthActionButton>
      )}
      {methods.includes("github") && (
        <AuthActionButton
          action={async () => {
            setClickedGithub(true)

            await signIn.social({
              provider: "github",
              ...(next && next.length > 0 ? { callbackURL: next } : {}),
            })
            return { error: null }
          }}
          disabled={disabled}
        >
          <Icons.gitHub />
          Sign up with GitHub
          {clickedGithub && <Spinner />}
        </AuthActionButton>
      )}
    </>
  )
}
