import { createAuthClient } from "better-auth/react"
import { twoFactorClient } from "better-auth/plugins"
import {
  emailOTPClient,
  adminClient,
  organizationClient,
} from "better-auth/client/plugins"

const authClient = createAuthClient({
  // No baseURL: defaults to this origin + /api/auth, which the rewrite forwards.
  plugins: [
    organizationClient(),
    adminClient(),
    emailOTPClient(),
    twoFactorClient({
      onTwoFactorRedirect({ twoFactorMethods }) {
        // twoFactorMethods is e.g. ["totp", "otp"]
        window.location.href = "/2fa" // Handle the 2FA verification redirect
      },
    }),
  ],
})

export const {
  signIn,
  signUp,
  signOut,
  useSession,
  getSession,
  listSessions,
  revokeOtherSessions,
  revokeSession,
  revokeSessions,
  emailOtp,
  sendVerificationEmail,
  forgetPassword,
  resetPassword,
  updateUser,
  organization,
  useActiveOrganization,
  useListOrganizations,
} = authClient
