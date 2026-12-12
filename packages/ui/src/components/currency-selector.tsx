"use client"

import * as React from "react"
import { memo, useCallback, useMemo } from "react"

import { Button } from "@figtree/ui/components/button"
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxTrigger,
  ComboboxValue,
} from "@figtree/ui/components/combobox"

import { cn } from "@figtree/ui/lib/utils"

import {
  ALL_CURRENCY_ITEMS,
  type Currency,
  type CurrencyCode,
} from "@figtree/location/currencies"

import { Icons } from "./icons"

type Props = {
  id?: string
  name?: string
  value?: CurrencyCode | null
  onValueChange: (value: CurrencyCode) => void
  excludeCurrencies?: readonly CurrencyCode[]
  disabled?: boolean
  isInvalid?: boolean
  placeholder?: string
  className?: string
  popupClassName?: string
  onBlur?: () => void
}

// -----------------------------------------------------------------------------
// Currency row
// -----------------------------------------------------------------------------

const CurrencyRow = memo(({ item }: { item: Currency }) => {
  return (
    <ComboboxItem
      value={item}
      className="gap-x-3 *:data-[slot=combobox-item-child]:space-x-2"
    >
      <span className="block w-10 shrink-0 text-quiet uppercase">
        {item.code}
      </span>

      <span className="truncate">{item.name}</span>
    </ComboboxItem>
  )
})

CurrencyRow.displayName = "CurrencyRow"

export function CurrencySelector({
  id,
  name,
  disabled,
  isInvalid,
  value,
  excludeCurrencies,
  onValueChange,
  onBlur,
  placeholder = "Select currency",
  className,
  popupClassName,
}: Props) {
  const [query, setQuery] = React.useState("")

  const baseCurrencies = useMemo(() => {
    if (!excludeCurrencies?.length) {
      return ALL_CURRENCY_ITEMS
    }

    const excludeSet = new Set(excludeCurrencies)

    return ALL_CURRENCY_ITEMS.filter((item) => !excludeSet.has(item.code))
  }, [excludeCurrencies])

  const filteredCurrencies = useMemo(() => {
    const trimmed = query.trim().toLowerCase()

    if (!trimmed) return baseCurrencies

    return baseCurrencies.filter(
      (item) =>
        item.code.toLowerCase().includes(trimmed) ||
        item.name.toLowerCase().includes(trimmed)
    )
  }, [query, baseCurrencies])

  const selectedItem = useMemo(
    () =>
      value
        ? (ALL_CURRENCY_ITEMS.find((currency) => currency.code === value) ??
          null)
        : null,
    [value]
  )

  const handleSelect = useCallback(
    (item: Currency | null) => {
      if (item) {
        onValueChange(item.code)
        setQuery("")
      }
    },
    [onValueChange]
  )

  return (
    <Combobox
      items={filteredCurrencies}
      value={selectedItem}
      onValueChange={handleSelect}
      name={name}
    >
      <ComboboxTrigger
        render={
          <Button
            className={cn(
              "w-full justify-between rounded-md px-2 text-tiny font-medium! after:rounded-md",
              className
            )}
            variant="outline"
            size="lg"
          />
        }
        id={id}
        disabled={disabled}
        onBlur={onBlur}
        aria-invalid={isInvalid}
      >
        <ComboboxValue placeholder={placeholder} />

        <Icons.chevronSelector className="size-4 text-quiet" />
      </ComboboxTrigger>

      <ComboboxPopup aria-label="Select currency" className={popupClassName}>
        <div className="border-b px-2 py-1">
          <ComboboxInput
            size="sm"
            className="w-full border-none focus:ring-0"
            placeholder="Search currencies..."
            showTrigger={false}
            value={query}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
              setQuery(event.target.value)
            }
            startAddon={<Icons.search className="text-quieter" />}
          />
        </div>

        <ComboboxEmpty>No currency found.</ComboboxEmpty>

        <ComboboxList>
          {filteredCurrencies.map((item) => (
            <CurrencyRow key={item.code} item={item} />
          ))}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  )
}
