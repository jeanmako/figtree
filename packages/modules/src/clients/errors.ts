import { FigtreeApiError } from "@figtree/lib/errors"
import type { PersonSummary } from "./types"

export const clientNotFound = () =>
  new FigtreeApiError({ code: "not_found", message: "Client not found" })
export const personNotFound = () =>
  new FigtreeApiError({ code: "not_found", message: "Person not found" })
export const contactNotFound = () =>
  new FigtreeApiError({ code: "not_found", message: "Contact not found" })
export const unprocessable = (message: string) =>
  new FigtreeApiError({ code: "unprocessable_entity", message })
export const loadFailed = (what: string) =>
  new FigtreeApiError({
    code: "internal_server_error",
    message: `Failed to load ${what}`,
  })

/** `details.person` lets the UI offer "use this person". Same workspace as the caller, so nothing crosses tenants. */
export const emailTaken = (existing: PersonSummary) =>
  new FigtreeApiError({
    code: "conflict",
    message: "Someone with this email already exists in your workspace",
    details: { reason: "email_exists", person: existing },
  })
