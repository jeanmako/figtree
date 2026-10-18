"use client"

import type * as React from "react"

import { CheckboxCardGroup } from "@figtree/ui/components/checkbox-card"
import {
  FormBase,
  type FormControlProps,
} from "@figtree/ui/components/shared/form/form-base"
import { useFieldContext } from "@figtree/ui/hooks/form-hook"

type CheckboxCardGroupProps = React.ComponentProps<typeof CheckboxCardGroup>

type FormCheckboxCardGroupProps = FormControlProps &
  Omit<
    CheckboxCardGroupProps,
    "children" | "value" | "defaultValue" | "onValueChange"
  > & {
    children: React.ReactNode

    /**
     * Transform the next selection before updating the field.
     * Receives the next selection and the current field value.
     */
    transformValue?: (next: string[], previous: string[]) => string[]
  }

export function FormCheckboxCardGroup({
  children,
  transformValue,
  ...props
}: FormCheckboxCardGroupProps) {
  const field = useFieldContext<string[]>()

  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

  const handleValueChange = (next: string[]) => {
    const previous = field.state.value

    field.handleChange(transformValue ? transformValue(next, previous) : next)
  }

  return (
    <FormBase {...props}>
      <CheckboxCardGroup
        id={props.id ?? field.name}
        value={field.state.value}
        onValueChange={handleValueChange}
        aria-invalid={isInvalid}
        disabled={props.disabled}
        className={props.className}
      >
        {children}
      </CheckboxCardGroup>
    </FormBase>
  )
}
