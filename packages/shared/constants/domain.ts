import { clientEnv } from "@figtree/shared/env/client"
import { serverEnv } from "@figtree/shared/env/server"

const IS_PROD = serverEnv.NODE_ENV === "production"

const DOMAIN = clientEnv.NEXT_PUBLIC_APP_DOMAIN

export const DOMAINS = {
  production: {
    public: DOMAIN,
    app: `app.${DOMAIN}`,
    api: `api.${DOMAIN}`,
  },
  development: {
    public: "localhost",
    app: "app.localhost",
    api: "api.localhost",
  },
} as const

export const CURRENT_DOMAINS = IS_PROD
  ? DOMAINS.production
  : DOMAINS.development

export const APP_DOMAIN = CURRENT_DOMAINS.app
export const PUBLIC_DOMAIN = CURRENT_DOMAINS.public
export const API_DOMAIN = CURRENT_DOMAINS.api

export type FigtreeSurface = "public" | "app" | "api" | "unknown"
