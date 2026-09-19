"use client"

import { Spinner } from "@figtree/ui/components/spinner"
import { cn } from "@figtree/ui/lib/utils"
import { useEffect, useState } from "react"
import { useResendVerificationOtpMutation } from "../hooks/verification-otp-resend-mutation"
import { Button } from "@figtree/ui/components/button"
import { Text } from "@figtree/ui/components/text"

export const ResendVerificationOtp = ({ email }: { email: string }) => {
  const [delaySeconds, setDelaySeconds] = useState(0)
  const [state, setState] = useState<"default" | "success" | "error">("default")

  const mutation = useResendVerificationOtpMutation({ email })

  const isPending = mutation.isPending

  const executeResend = () => {
    mutation.mutate(undefined, {
      onSuccess: () => {
        setState("success")
        setDelaySeconds(60)
      },
      onError: () => {
        setState("error")
        setDelaySeconds(5)
      },
    })
  }

  useEffect(() => {
    if (delaySeconds > 0) {
      const interval = setInterval(
        () => setDelaySeconds(delaySeconds - 1),
        1000
      )

      return () => clearInterval(interval)
    }
  }, [delaySeconds])

  return (
    <div className="relative mt-4 text-center text-sm font-medium text-quiet">
      {delaySeconds === 0 && (
        <>
          {isPending && (
            <div className="absolute top-1/2 left-4 -translate-y-1/2 pr-1.5">
              <Spinner className="size-4" />
            </div>
          )}

          <Text
            as="p"
            variant={"bodyLg"}
            tone={"quiet"}
            fontWeight={"semibold"}
            className={cn(isPending && "opacity-80")}
          >
            Didn&apos;t receive a code?{" "}
            <Button
              variant="link"
              onClick={() => executeResend()}
              className={cn(
                "px-0 text-sm font-semibold text-foreground transition-colors",
                isPending && "pointer-events-none"
              )}
            >
              Resend
            </Button>
          </Text>
        </>
      )}

      {state === "success" && delaySeconds > 0 && (
        <p className="text-sm text-neutral-500">
          Code sent successfully. <Delay seconds={delaySeconds} />
        </p>
      )}

      {state === "error" && delaySeconds > 0 && (
        <p className="text-sm text-neutral-500">
          Failed to send code. <Delay seconds={delaySeconds} />
        </p>
      )}
    </div>
  )
}

const Delay = ({ seconds }: { seconds: number }) => {
  return (
    <span className="ml-1 text-sm text-neutral-400 tabular-nums">
      {seconds}s
    </span>
  )
}
