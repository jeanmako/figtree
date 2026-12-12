"use client"

import { useMemo } from "react"

import {
  countryList,
  getCountry,
  isCountryCode,
  type CountryCode,
} from "@figtree/location/countries"

import { CountryFlag } from "@figtree/ui/components/country-flag"
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxTrigger,
} from "@figtree/ui/components/combobox"
import { Button } from "@figtree/ui/components/button"
import { Icons } from "@figtree/ui/components/icons"
import { cn } from "@figtree/ui/lib/utils"

type Props = {
  value?: CountryCode
  id?: string
  name: string
  onValueChange: (value: CountryCode) => void
  onBlur?: () => void
  disabled?: boolean
  isInvalid?: boolean
  placeholder?: string
  size?: "default" | "lg" | "2xl"
  className?: string
  popupClassName?: string
  searchPlaceholder?: string
  emptyMessage?: string
}

export function CountrySelector({
  id,
  name,
  value,
  onValueChange,
  onBlur,
  disabled = false,
  isInvalid = false,
  placeholder = "Select country",
  size = "lg",
  className,
  searchPlaceholder = "Search country...",
  emptyMessage = "No country found.",
  popupClassName,
}: Props) {
  const selectedCountry = useMemo(
    () => (value ? getCountry(value) : undefined),
    [value]
  )

  const handleValueChange = (nextValue: unknown) => {
    if (typeof nextValue !== "string" || !isCountryCode(nextValue)) {
      return
    }

    onValueChange(nextValue)
  }

  return (
    <Combobox
      name={name}
      items={countryList}
      value={value ?? ""}
      onValueChange={handleValueChange}
    >
      <ComboboxTrigger
        render={
          <Button
            className={cn(
              "w-full justify-between rounded-md px-2 text-tiny font-medium! after:rounded-md data-[size=2xl]:rounded-lg data-[size=2xl]:text-sm data-[size=2xl]:after:rounded-lg",
              className
            )}
            variant="outline"
            size={size}
            data-size={size}
          />
        }
        id={id}
        disabled={disabled}
        onBlur={onBlur}
        aria-invalid={isInvalid}
      >
        {selectedCountry ? (
          <span className="flex items-center gap-2 truncate text-foreground">
            <CountryFlag
              className="text-xl"
              countryCode={selectedCountry.code}
              emoji={selectedCountry.flag}
            />

            <span>{selectedCountry.name}</span>
          </span>
        ) : (
          <span className="truncate text-secondary-foreground">
            {placeholder}
          </span>
        )}

        <Icons.chevronSelector className="size-4 text-quiet" />
      </ComboboxTrigger>

      <ComboboxPopup aria-label={placeholder} className={popupClassName}>
        <div className="border-b px-2 py-1">
          <ComboboxInput
            className="w-full border-none focus:ring-0"
            placeholder={searchPlaceholder}
            showTrigger={false}
            startAddon={<Icons.search className="text-quieter" />}
            size="sm"
          />
        </div>

        <ComboboxEmpty>{emptyMessage}</ComboboxEmpty>

        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item.code} value={item.code}>
              <CountryFlag
                className="mr-2 text-lg"
                countryCode={item.code}
                emoji={item.flag}
              />

              {item.name}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  )
}
