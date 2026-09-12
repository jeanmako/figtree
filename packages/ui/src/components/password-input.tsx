"use client"

import { Input } from "@figtree/ui/components/input"
import { cn } from "@figtree/ui/lib/utils"
import {
  useState,
  createContext,
  useContext,
  type ComponentProps,
  type ReactNode,
  type ChangeEvent,
  useEffect,
  useDeferredValue,
} from "react"
import { ZxcvbnFactory, type ZxcvbnResult } from "@zxcvbn-ts/core"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@figtree/ui/components/tooltip"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@figtree/ui/components/input-group"
import { BaseUIEvent } from "@base-ui/react"
import { Icons } from "./icons"

const PasswordInputContext = createContext<{ password: string } | null>(null)

type ZxcvbnInstance = InstanceType<typeof ZxcvbnFactory>

let zxcvbnInstance: ZxcvbnInstance | null = null
let zxcvbnLoading: Promise<ZxcvbnInstance> | null = null

function loadZxcvbn(): Promise<ZxcvbnInstance> {
  if (zxcvbnInstance) {
    return Promise.resolve(zxcvbnInstance)
  }

  if (zxcvbnLoading) {
    return zxcvbnLoading
  }

  zxcvbnLoading = Promise.all([
    import("@zxcvbn-ts/language-common"),
    import("@zxcvbn-ts/language-en"),
  ])
    .then(([common, english]) => {
      const instance = new ZxcvbnFactory({
        translations: english.translations,
        graphs: common.adjacencyGraphs,
        dictionary: {
          ...common.dictionary,
          ...english.dictionary,
        },
        maxLength: 50,
      })

      zxcvbnInstance = instance

      return instance
    })
    .catch((error) => {
      zxcvbnLoading = null
      throw error
    })

  return zxcvbnLoading
}

export function PasswordInput({
  children,
  onChange,
  value,
  defaultValue,
  ...props
}: Omit<ComponentProps<typeof Input>, "type"> & {
  children?: ReactNode
}) {
  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState(defaultValue ?? "")

  const Icon = showPassword ? Icons.hide : Icons.eye
  const currentValue = value ?? password

  const handleChange = (
    e: BaseUIEvent<ChangeEvent<HTMLInputElement, HTMLInputElement>>
  ) => {
    setPassword(e.target.value)
    onChange?.(e)
  }

  return (
    <PasswordInputContext value={{ password: currentValue.toString() }}>
      <div className="w-full space-y-2">
        <InputGroup className="w-full overflow-hidden rounded-md">
          <InputGroupInput
            {...props}
            value={value}
            defaultValue={defaultValue}
            type={showPassword ? "text" : "password"}
            onChange={handleChange}
          />
          <InputGroupAddon align="inline-end" className="py-0">
            <InputGroupButton
              size="icon-xs"
              onClick={() => setShowPassword((p) => !p)}
            >
              <Icon className="size-4.5 text-quiet" />
              <span className="sr-only">
                {showPassword ? "Hide password" : "Show password"}
              </span>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        {children}
      </div>
    </PasswordInputContext>
  )
}

export function PasswordInputStrengthChecker() {
  const { password } = usePasswordInput()
  const deferredPassword = useDeferredValue(password)

  const [zxcvbn, setZxcvbn] = useState<ZxcvbnInstance | null>(null)
  const [strengthResult, setStrengthResult] = useState<ZxcvbnResult | null>(
    null
  )
  const [errorLoadingOptions, setErrorLoadingOptions] = useState(false)

  useEffect(() => {
    let cancelled = false

    loadZxcvbn()
      .then((instance) => {
        if (!cancelled) {
          setZxcvbn(instance)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setErrorLoadingOptions(true)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    if (!zxcvbn || deferredPassword.length === 0) {
      return
    }

    zxcvbn
      .checkAsync(deferredPassword)
      .then((result) => {
        if (!cancelled) {
          setStrengthResult(result)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStrengthResult(null)
        }
      })

    return () => {
      cancelled = true
    }
  }, [zxcvbn, deferredPassword])

  if (errorLoadingOptions) {
    return null
  }

  const currentStrengthResult =
    zxcvbn && deferredPassword.length > 0 ? strengthResult : null
  const score = currentStrengthResult?.score ?? 0

  function getLabel() {
    if (deferredPassword.length === 0) {
      return "Password strength"
    }

    if (!zxcvbn) {
      return "Loading strength checker"
    }

    switch (score) {
      case 0:
      case 1:
        return "Very weak"

      case 2:
        return "Weak"

      case 3:
        return "Strong"

      case 4:
        return "Very strong"

      default:
        return "Password strength"
    }
  }

  const label = getLabel()
  const warning = currentStrengthResult?.feedback.warning

  return (
    <div className="space-y-0.5">
      <div
        role="progressbar"
        aria-label="Password Strength"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={4}
        aria-valuetext={label}
        className="flex gap-1.5"
      >
        {Array.from({ length: 4 }).map((_, index) => {
          const color = score >= 3 ? "bg-primary" : "bg-destructive"

          return (
            <div
              key={index}
              className={cn(
                "h-1.5 flex-1 rounded-full",
                score > index ? color : "bg-secondary"
              )}
            />
          )
        })}
      </div>

      <div className="flex justify-end text-tiny leading-4 font-medium tracking-snug text-quiet">
        {warning == null ? (
          label
        ) : (
          <Tooltip>
            <TooltipTrigger className="underline underline-offset-1">
              {label}
            </TooltipTrigger>

            <TooltipContent side="bottom" sideOffset={4} className="text-base">
              {warning}
            </TooltipContent>
          </Tooltip>
        )}
      </div>
    </div>
  )
}

function usePasswordInput() {
  const context = useContext(PasswordInputContext)

  if (context == null) {
    throw new Error(
      "usePasswordInput must be used within a PasswordInputContext"
    )
  }

  return context
}
