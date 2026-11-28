import { PublicWorkspace, Workspace } from "../workspace"

// Opt-in at the boundary: a new column never reaches a client until we add it here.
function toPublicWorkspace(w: Workspace, memberId: string): PublicWorkspace {
  return {
    id: w.id,
    name: w.name,
    slug: w.slug,
    logo: w.logo,
    status: w.status,
    timezone: w.timezone,
    currencyCode: w.currencyCode,
    countryCode: w.countryCode,
    setupRequired: w.setupRequired,
    isAccountOwner: w.accountOwnerId === memberId,
  }
}

export { toPublicWorkspace }
