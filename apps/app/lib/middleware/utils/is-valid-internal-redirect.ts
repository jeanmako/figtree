export function isValidInternalRedirect(
  redirectPath: string,
  currentUrl: string | URL
): boolean {
  try {
    // Only allow relative paths.
    if (!redirectPath.startsWith("/")) {
      return false
    }

    // Reject protocol-relative URLs such as //evil.com.
    if (redirectPath.startsWith("//")) {
      return false
    }

    const base = new URL(currentUrl)
    const redirectUrl = new URL(redirectPath, base)

    // Defense in depth: ensure the resolved URL remains same-origin.
    return redirectUrl.origin === base.origin
  } catch {
    return false
  }
}

export function getValidInternalRedirectPath({
  redirectPath,
  currentUrl,
}: {
  redirectPath?: string | null
  currentUrl: string | URL
}): string | null {
  if (!redirectPath) {
    return null
  }
  const valid = isValidInternalRedirect(redirectPath, currentUrl)
  return valid ? redirectPath : null
}
