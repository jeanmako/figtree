import { betterAuth, type BetterAuthOptions } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { twoFactor, emailOTP, admin, organization } from "better-auth/plugins"
import { createAuthMiddleware } from "better-auth/api"

import type { Database } from "@figtree/db"
import { serverEnv } from "@figtree/shared/env/server"

import { hashPassword, validatePassword } from "./password"
import {
  TOTP_CODE_LENGTH,
  TOTP_EXPIRY_IN,
  PASSWORD_RESET_TOKEN_EXPIRY,
} from "./constants"
import { userConfig } from "./user.config"
import { COOKIE_PREFIX } from "./constants"

export type AuthConfig = {
  db: Database
  appUrl: string
  isProduction: boolean
  githubClientId: string
  githubClientSecret: string
  googleClientId: string
  googleClientSecret: string
}

export function createAuth({
  db,
  appUrl,
  isProduction,
  githubClientId,
  githubClientSecret,
  googleClientId,
  googleClientSecret,
}: AuthConfig) {
  const authOptions = {
    appName: "Accord",

    trustedOrigins: [appUrl],

    database: drizzleAdapter(db, {
      provider: "pg",
    }),

    emailAndPassword: {
      enabled: true,
      requireEmailVerification: false,
      revokeSessionsOnPasswordReset: true,
      resetPasswordTokenExpiresIn: PASSWORD_RESET_TOKEN_EXPIRY,
      maxPasswordLength: 72,
      password: {
        hash: hashPassword,
        verify: validatePassword,
      },
    },

    socialProviders: {
      github: {
        clientId: githubClientId,
        clientSecret: githubClientSecret,
      },
      google: {
        clientId: googleClientId,
        clientSecret: googleClientSecret,
      },
    },

    advanced: {
      cookiePrefix: COOKIE_PREFIX,
      useSecureCookies: isProduction,
      defaultCookieAttributes: {
        httpOnly: true,
        secure: isProduction,
        sameSite: "lax",
      },
      database: {
        generateId: false,
      },
    },

    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
      cookieCache: {
        enabled: true,
        maxAge: 5 * 60,
      },
    },

    plugins: [
      organization(),
      admin(),

      twoFactor({
        issuer: "Accord",
        totpOptions: {
          period: TOTP_EXPIRY_IN,
          digits: TOTP_CODE_LENGTH,
        },
      }),

      emailOTP({
        overrideDefaultEmailVerification: true,
        sendVerificationOnSignUp: true,
        expiresIn: 300,

        async sendVerificationOTP({ email, otp, type }) {
          if (type === "email-verification") {
            if (!isProduction) {
              console.log("Your verification code:", otp)
            }

            // TODO: Send the verification email in production.
          } else if (type === "forget-password") {
            // TODO: Send the password reset OTP.
          }
        },
      }),
    ],

    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        if (ctx.path === "/sign-up/email") {
          return {
            context: {
              ...ctx,
              body: {
                ...ctx.body,
                image: `https://api.dicebear.com/9.x/thumbs/svg?seed=${encodeURIComponent(
                  ctx.body.email
                )}`,
              },
            },
          }
        }
      }),
    },

    ...userConfig,
  } satisfies BetterAuthOptions

  return betterAuth(authOptions)
}
