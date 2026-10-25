"use client"

import type * as React from "react"

import { RadioCardGroup } from "@figtree/ui/components/radio-card"
import {
  FormBase,
  type FormControlProps,
} from "@figtree/ui/components/shared/form/form-base"
import { useFieldContext } from "@figtree/ui/hooks/form-hook"

type RadioCardGroupProps = React.ComponentProps<typeof RadioCardGroup>

type FormRadioCardGroupProps = FormControlProps &
  Omit<
    RadioCardGroupProps,
    "children" | "value" | "defaultValue" | "onValueChange"
  > & {
    /** The RadioCards rendered within the group. */
    children: React.ReactNode
  }

/**
 * A group of RadioCards bound to a TanStack Form field
 * whose value is a single string.
 */
export function FormRadioCardGroup({
  children,
  ...props
}: FormRadioCardGroupProps) {
  const field = useFieldContext<string>()

  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

  return (
    <FormBase {...props}>
      <RadioCardGroup
        id={props.id ?? field.name}
        value={field.state.value}
        onValueChange={field.handleChange}
        onBlur={(event) => {
          const nextTarget = event.relatedTarget as Node | null

          if (!nextTarget || !event.currentTarget.contains(nextTarget)) {
            field.handleBlur()
          }
        }}
        aria-invalid={isInvalid}
        disabled={props.disabled}
        className={props.className}
      >
        {children}
      </RadioCardGroup>
    </FormBase>
  )
}
