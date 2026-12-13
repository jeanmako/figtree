"use client"

import { getTimezones, type Timezone } from "@figtree/location/timezones"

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

import { Button } from "@figtree/ui/components/button"
import { Icons } from "@figtree/ui/components/icons"
import { cn } from "@figtree/ui/lib/utils"

type Props = {
  id?: string
  name: string
  value?: Timezone
  className?: string
  size?: "default" | "lg" | "2xl"
  onValueChange: (value: Timezone) => void
  onBlur?: () => void
  disabled?: boolean
  isInvalid?: boolean
  popupClassName?: string
  placeholder?: string
  searchPlaceholder?: string
  emptyMessage?: string
}

export function TimezoneSelector({
  id,
  name,
  value,
  onValueChange,
  onBlur,
  disabled = false,
  isInvalid = false,
  className,
  size = "lg",
  popupClassName,
  placeholder = "Select timezone",
  searchPlaceholder = "Search...",
  emptyMessage = "No timezone found.",
}: Props) {
  const timezones = getTimezones()

  const items = timezones.map((timezone) => ({
    value: timezone.tzCode,
    label: `${timezone.name} (${timezone.utc})`,
    timezone,
  }))

  return (
    <Combobox
      name={name}
      items={items}
      value={items.find((item) => item.value === value) ?? null}
      onValueChange={(item) => {
        if (!item) return

        onValueChange(item.value)
      }}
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

      <ComboboxPopup aria-label={placeholder} className={popupClassName}>
        <div className="border-b p-2">
          <ComboboxInput
            className="w-full border-none focus:ring-0"
            placeholder={searchPlaceholder}
            showTrigger={false}
            startAddon={<Icons.search className="text-quieter" />}
          />
        </div>

        <ComboboxEmpty>{emptyMessage}</ComboboxEmpty>

        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item.value} value={item}>
              {item.timezone.name}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  )
}
