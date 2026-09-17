const APP_REDIRECTS = {
  "/account": "/account/settings",
  "/welcome": "/onboarding/welcome",

  // We will be adding more redirects here as we go.
} as const

export const appRedirect = async (path: string) => {
  if (path in APP_REDIRECTS) {
    return APP_REDIRECTS[path as keyof typeof APP_REDIRECTS]
  }

  return null
}
