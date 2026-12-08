"use client"

import * as React from "react"
import {
  AsYouType,
  getCountries,
  getCountryCallingCode,
  getExampleNumber,
  parseDigits,
  parsePhoneNumberFromString,
  type CountryCode,
  type PhoneNumberType,
} from "libphonenumber-js/max"
import examples from "libphonenumber-js/examples.mobile.json"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@figtree/ui/lib/utils"
import { Button } from "@figtree/ui/components/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@figtree/ui/components/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@figtree/ui/components/popover"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@figtree/ui/components/input-group"

const ALL_COUNTRIES = getCountries()

const MAX_E164_DIGITS = 15

const onlyDigits = (value: string) =>
  Array.from(value)
    .map((character) => parseDigits(character))
    .join("")

type PhoneState = {
  text: string
  country: CountryCode
  value: string
}

type PhoneInputProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "type"
> & {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  defaultCountry?: CountryCode
  countries?: CountryCode[]
  locale?: string
}

type IsValidPhoneOptions = {
  types?: PhoneNumberType[]
}

/**
 * Returns the national significant number from an AsYouType instance.
 *
 * The calling code is removed from the resulting E.164 value.
 */
function nationalOf(ayt: AsYouType, callingCode: string): string {
  const value = ayt.getNumberValue()

  if (!value) {
    return ""
  }

  return value.slice(1 + callingCode.length)
}

/**
 * Selects the best country when multiple countries share a calling code.
 */
function pickCountry(
  callingCode: string,
  countries: CountryCode[],
  detectedCountry?: CountryCode,
  currentCountry?: CountryCode
): CountryCode | undefined {
  const matchingCountries = countries.filter(
    (country) => getCountryCallingCode(country) === callingCode
  )

  if (detectedCountry && matchingCountries.includes(detectedCountry)) {
    return detectedCountry
  }

  if (currentCountry && matchingCountries.includes(currentCountry)) {
    return currentCountry
  }

  return matchingCountries[0]
}

/**
 * Checks whether a number exceeds the maximum supported length.
 */
function exceedsMaxLength(ayt: AsYouType): boolean {
  const value = ayt.getNumberValue()

  if (value && onlyDigits(value).length > MAX_E164_DIGITS) {
    return true
  }

  return ayt.validateLength() === "TOO_LONG"
}

/**
 * Builds state from national-format input.
 */
function fromNationalInput(input: string, country: CountryCode): PhoneState {
  const callingCode = getCountryCallingCode(country)
  const digits = onlyDigits(input)

  let acceptedDigits = digits
  let ayt = new AsYouType(country)

  while (acceptedDigits.length > 0) {
    ayt = new AsYouType(country)
    ayt.input(acceptedDigits)

    if (!exceedsMaxLength(ayt)) {
      break
    }

    acceptedDigits = acceptedDigits.slice(0, -1)
  }

  const text = ayt.input(acceptedDigits)

  const nationalNumber = nationalOf(ayt, callingCode) || acceptedDigits

  const value = nationalNumber ? `+${callingCode}${nationalNumber}` : ""

  return {
    text,
    country,
    value,
  }
}

/**
 * Builds state from international-format input.
 *
 * The input must begin with "+".
 */
function fromInternationalInput(
  input: string,
  countries: CountryCode[],
  currentCountry: CountryCode
): PhoneState | null {
  const digits = onlyDigits(input)

  if (!digits) {
    return {
      text: "",
      country: currentCountry,
      value: "",
    }
  }

  let acceptedDigits = digits
  let ayt = new AsYouType()
  let formatted = ""

  while (acceptedDigits.length > 0) {
    ayt = new AsYouType()
    formatted = ayt.input(`+${acceptedDigits}`)

    if (!exceedsMaxLength(ayt)) {
      break
    }

    acceptedDigits = acceptedDigits.slice(0, -1)
  }

  if (!acceptedDigits) {
    return {
      text: "",
      country: currentCountry,
      value: "",
    }
  }

  const callingCode = ayt.getCallingCode()

  if (!callingCode) {
    return {
      text: formatted,
      country: currentCountry,
      value: `+${acceptedDigits}`,
    }
  }

  const country = pickCountry(
    callingCode,
    countries,
    ayt.getCountry(),
    currentCountry
  )

  if (!country) {
    return null
  }

  const nationalNumber = nationalOf(ayt, callingCode)

  return {
    text: nationalNumber
      ? new AsYouType(country).input(nationalNumber)
      : formatted,
    country,
    value: `+${acceptedDigits}`,
  }
}

/**
 * Converts an externally supplied E.164 value into component state.
 */
function fromExternalValue(
  value: string,
  currentCountry: CountryCode,
  countries: CountryCode[]
): PhoneState {
  if (!value) {
    return {
      text: "",
      country: currentCountry,
      value: "",
    }
  }

  if (!value.startsWith("+")) {
    return {
      text: value,
      country: currentCountry,
      value,
    }
  }

  const parsed = parsePhoneNumberFromString(value, {
    extract: false,
  })

  if (!parsed) {
    return {
      text: value,
      country: currentCountry,
      value,
    }
  }

  const country = parsed.country

  if (!country || !countries.includes(country)) {
    return {
      text: value,
      country: currentCountry,
      value,
    }
  }

  return {
    text: parsed.formatNational(),
    country,
    value,
  }
}

/**
 * Calculates the caret position after formatting.
 *
 * It preserves the number of digits before the cursor rather than
 * preserving the original character position.
 */
function caretAfterDigits(formatted: string, digitCount: number): number {
  if (digitCount <= 0) {
    return 0
  }

  let count = 0

  for (let index = 0; index < formatted.length; index++) {
    if (/\d/.test(formatted[index] as string)) {
      count++

      if (count >= digitCount) {
        return index + 1
      }
    }
  }

  return formatted.length
}

function flagEmoji(country: CountryCode): string {
  return country
    .toUpperCase()
    .replace(/./g, (character) =>
      String.fromCodePoint(127397 + character.charCodeAt(0))
    )
}

/**
 * Validates a canonical E.164 phone number.
 *
 * This checks numbering-plan validity, not whether a carrier
 * has actually assigned the number.
 */
export function isValidPhone(
  value: string | undefined | null,
  options: IsValidPhoneOptions = {}
): boolean {
  if (!value || !/^\+[1-9]\d{1,14}$/.test(value)) {
    return false
  }

  const phone = parsePhoneNumberFromString(value, {
    extract: false,
  })

  if (!phone?.isValid() || phone.number !== value) {
    return false
  }

  const { types } = options

  if (!types?.length) {
    return true
  }

  const type = phone.getType()

  if (!type) {
    return false
  }

  if (type === "FIXED_LINE_OR_MOBILE") {
    return types.some(
      (requestedType) =>
        requestedType === "FIXED_LINE" ||
        requestedType === "MOBILE" ||
        requestedType === "FIXED_LINE_OR_MOBILE"
    )
  }

  return types.includes(type)
}

export const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  (
    {
      value,
      defaultValue = "",
      onChange,
      defaultCountry = "US",
      countries = ALL_COUNTRIES,
      locale = "en",
      className,
      placeholder,
      disabled,
      onBlur,
      ...inputProps
    },
    forwardedRef
  ) => {
    if (countries.length === 0) {
      throw new Error("PhoneInput requires at least one allowed country.")
    }

    const allowedCountries = React.useMemo(() => countries, [countries])

    const initialCountry = allowedCountries.includes(defaultCountry)
      ? defaultCountry
      : allowedCountries[0]

    const [state, setState] = React.useState<PhoneState>(() =>
      fromExternalValue(
        value ?? defaultValue,
        initialCountry as CountryCode,
        allowedCountries
      )
    )

    const [open, setOpen] = React.useState(false)

    const inputRef = React.useRef<HTMLInputElement>(null)

    const pendingCaret = React.useRef<number | null>(null)

    const isControlled = value !== undefined

    const setInputRef = React.useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node

        if (typeof forwardedRef === "function") {
          forwardedRef(node)
        } else if (forwardedRef) {
          forwardedRef.current = node
        }
      },
      [forwardedRef]
    )

    /**
     * Synchronize controlled values with internal display state.
     */
    React.useEffect(() => {
      if (!isControlled) {
        return
      }

      setState((current) =>
        fromExternalValue(value ?? "", current.country, allowedCountries)
      )
    }, [value, isControlled, allowedCountries])

    /**
     * Keep the selected country within the current allowlist.
     */
    React.useEffect(() => {
      setState((current) => {
        if (allowedCountries.includes(current.country)) {
          return current
        }

        const nextCountry = allowedCountries.includes(defaultCountry)
          ? defaultCountry
          : allowedCountries[0]

        const nextState = fromNationalInput(
          onlyDigits(current.text),
          nextCountry as CountryCode
        )

        if (!isControlled && nextState.value !== current.value) {
          onChange?.(nextState.value)
        }

        return nextState
      })
    }, [allowedCountries, defaultCountry, isControlled, onChange])

    /**
     * Restore the caret after the formatted value has rendered.
     */
    React.useLayoutEffect(() => {
      const caret = pendingCaret.current

      if (caret === null || !inputRef.current) {
        return
      }

      inputRef.current.setSelectionRange(caret, caret)
      pendingCaret.current = null
    }, [state.text])

    const countryOptions = React.useMemo(() => {
      const displayNames = new Intl.DisplayNames([locale], { type: "region" })

      return allowedCountries
        .map((country) => ({
          country,
          name: displayNames.of(country) ?? country,
          callingCode: getCountryCallingCode(country),
        }))
        .sort((a, b) => a.name.localeCompare(b.name, locale))
    }, [allowedCountries, locale])

    const example = React.useMemo(
      () => getExampleNumber(state.country, examples)?.formatNational(),
      [state.country]
    )

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const input = event.target.value
      const cursor = event.target.selectionStart ?? input.length

      const digitsBeforeCursor = onlyDigits(input.slice(0, cursor)).length

      let nextState: PhoneState

      if (input.startsWith("+")) {
        const parsed = fromInternationalInput(
          input,
          allowedCountries,
          state.country
        )

        if (!parsed) {
          return
        }

        nextState = parsed
      } else {
        nextState = fromNationalInput(input, state.country)
      }

      pendingCaret.current = caretAfterDigits(
        nextState.text,
        digitsBeforeCursor
      )

      setState(nextState)

      if (nextState.value !== state.value) {
        onChange?.(nextState.value)
      }
    }

    const handleCountryChange = (country: CountryCode) => {
      const nextState = fromNationalInput(onlyDigits(state.text), country)

      setState(nextState)
      setOpen(false)

      if (nextState.value !== state.value) {
        onChange?.(nextState.value)
      }

      requestAnimationFrame(() => {
        inputRef.current?.focus()
      })
    }

    const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
      if (!state.value) {
        setState((current) => ({
          ...current,
          text: "",
        }))
      }

      onBlur?.(event)
    }

    return (
      <InputGroup className={cn(className)}>
        <InputGroupAddon align="inline-start">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={disabled}
                  className="h-8 gap-1 px-2"
                  aria-label="Select country"
                />
              }
            >
              <span aria-hidden="true">{flagEmoji(state.country)}</span>

              <span className="text-muted-foreground">
                +{getCountryCallingCode(state.country)}
              </span>

              <ChevronsUpDown className="size-3.5 opacity-50" />
            </PopoverTrigger>

            <PopoverContent className="w-70 p-0" align="start">
              <Command>
                <CommandInput placeholder="Search country..." />

                <CommandList>
                  <CommandEmpty>No country found.</CommandEmpty>

                  <CommandGroup>
                    {countryOptions.map((option) => (
                      <CommandItem
                        key={option.country}
                        value={`${option.name} ${option.country} ${option.callingCode}`}
                        onSelect={() => handleCountryChange(option.country)}
                      >
                        <span aria-hidden="true">
                          {flagEmoji(option.country)}
                        </span>

                        <span className="flex-1">{option.name}</span>

                        <span className="text-muted-foreground">
                          +{option.callingCode}
                        </span>

                        <Check
                          className={cn(
                            "ml-2 size-4",
                            state.country === option.country
                              ? "opacity-100"
                              : "opacity-0"
                          )}
                        />
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </InputGroupAddon>

        <InputGroupInput
          {...inputProps}
          ref={setInputRef}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          disabled={disabled}
          value={state.text}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={placeholder ?? example ?? "Phone number"}
        />
      </InputGroup>
    )
  }
)

PhoneInput.displayName = "PhoneInput"
