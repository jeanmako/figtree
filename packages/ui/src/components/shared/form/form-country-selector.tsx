"use client"

import {
  FormBase,
  FormControlProps,
} from "@figtree/ui/components/shared/form/form-base"

import { CountrySelector } from "@figtree/ui/components/country-selector"

import { useFieldContext } from "@figtree/ui/hooks/form-hook"

import type { CountryOrRegionCode } from "@figtree/location/countries"

type CountrySelectorProps = Omit<FormControlProps, "size"> & {
  size?: "default" | "lg" | "2xl"
  searchPlaceholder?: string
  emptyMessage?: string
  popupClassName?: string
}

export function FormCountrySelector({ size, ...props }: CountrySelectorProps) {
  const field = useFieldContext<CountryOrRegionCode>()
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

  return (
    <FormBase {...props}>
      <CountrySelector
        name={field.name}
        size={size}
        id={props.id ?? field.name}
        disabled={props.disabled}
        isInvalid={isInvalid}
        value={field.state.value}
        onValueChange={field.handleChange}
        onBlur={field.handleBlur}
        className={props.className}
        popupClassName={props.popupClassName}
      />
    </FormBase>
  )
}
