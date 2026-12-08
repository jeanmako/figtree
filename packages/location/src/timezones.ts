import { timezones } from "./timezone"

export function getTimezones() {
  return timezones
}

export const timezoneValues = timezones.map(({ tzCode }) => tzCode)

export type Timezone = (typeof timezones)[number]["tzCode"]
/**
 * Validate that a timezone string is valid using Intl.DateTimeFormat.
 * This is more reliable than checking against a static list as it uses
 * the runtime's actual timezone database.
 *
 * @param tz - Timezone string to validate (e.g., 'America/New_York', 'UTC')
 * @returns true if valid IANA timezone, false otherwise
 */
export function isValidTimezone(tz: string): tz is Timezone {
  return (
    timezoneValues.includes(tz as Timezone) &&
    (() => {
      try {
        new Intl.DateTimeFormat("en-US", { timeZone: tz })
        return true
      } catch {
        return false
      }
    })()
  )
}
