export type AuthErrorCode =
  | "NO_CREDENTIALS"
  | "INVALID_CREDENTIALS"
  | "EXCEEDED_LOGIN_ATTEMPTS"
  | "TOO_MANY_LOGIN_ATTEMPTS"
  | "EMAIL_NOT_VERIFIED"
  | "OAUTH_CALLBACK_ERROR"
  | "OAUTH_SIGNIN_ERROR"
  | "OAUTH_PROCESSING_ERROR"
  | "NETWORK_ERROR"
  | "UNKNOWN"

export type ErrorDisplayType = "inline" | "toast"

export interface AuthError {
  code: AuthErrorCode
  message: string
  display: ErrorDisplayType
  field?: "email" | "password" | "otp"
  retryable?: boolean
}

export const authErrorMap: Record<AuthErrorCode, AuthError> = {
  NO_CREDENTIALS: {
    code: "NO_CREDENTIALS",
    message: "Please provide an email and password.",
    display: "inline",
    field: "email",
  },

  INVALID_CREDENTIALS: {
    code: "INVALID_CREDENTIALS",
    message: "Email or password is incorrect.",
    display: "inline",
    field: "password",
  },

  EXCEEDED_LOGIN_ATTEMPTS: {
    code: "EXCEEDED_LOGIN_ATTEMPTS",
    message: "Account locked due to too many attempts. Contact support.",
    display: "toast",
  },

  TOO_MANY_LOGIN_ATTEMPTS: {
    code: "TOO_MANY_LOGIN_ATTEMPTS",
    message: "Too many attempts. Please try again later.",
    display: "toast",
    retryable: true,
  },

  EMAIL_NOT_VERIFIED: {
    code: "EMAIL_NOT_VERIFIED",
    message: "Please verify your email address.",
    display: "inline",
    field: "email",
  },

  OAUTH_PROCESSING_ERROR: {
    code: "OAUTH_PROCESSING_ERROR",
    message:
      "We encountered an issue processing your request. Please try again.",
    display: "toast",
  },

  OAUTH_SIGNIN_ERROR: {
    code: "OAUTH_SIGNIN_ERROR",
    message: "There was an issue signing you in. Check provider settings.",
    display: "toast",
  },

  OAUTH_CALLBACK_ERROR: {
    code: "OAUTH_CALLBACK_ERROR",
    message: "Problem processing OAuth response. Please try again.",
    display: "toast",
  },

  NETWORK_ERROR: {
    code: "NETWORK_ERROR",
    message: "Network error. Check your connection.",
    display: "toast",
    retryable: true,
  },

  UNKNOWN: {
    code: "UNKNOWN",
    message: "Something went wrong. Please try again.",
    display: "toast",
  },
}

// Errors coming from the Better Auth

const errorCodeMap: Record<string, AuthErrorCode> = {
  "no-credentials": "NO_CREDENTIALS",
  "invalid-credentials": "INVALID_CREDENTIALS",
  "exceeded-login-attempts": "EXCEEDED_LOGIN_ATTEMPTS",
  "too-many-login-attempts": "TOO_MANY_LOGIN_ATTEMPTS",
  "email-not-verified": "EMAIL_NOT_VERIFIED",
  Callback: "OAUTH_PROCESSING_ERROR",
  OAuthSignin: "OAUTH_SIGNIN_ERROR",
  OAuthCallback: "OAUTH_CALLBACK_ERROR",
}

export function mapToAuthError(err: unknown) {
  if (typeof err === "string") {
    const mapped = errorCodeMap[err]
    return authErrorMap[mapped ?? "UNKNOWN"]
  }

  if (typeof err === "object" && err !== null && "code" in err) {
    const raw = (err as any).code
    const mapped = errorCodeMap[raw]
    return authErrorMap[mapped ?? "UNKNOWN"]
  }

  return authErrorMap.UNKNOWN
}
