import { betterAuth, BetterAuthOptions } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { db } from "@figtree/db/db"
import { hashPassword, validatePassword } from "./password"
import {
  TOTP_CODE_LENGTH,
  TOTP_EXPIRY_IN,
  PASSWORD_RESET_TOKEN_EXPIRY,
} from "./constants"
import { twoFactor, emailOTP, admin, organization } from "better-auth/plugins"
import { createAuthMiddleware } from "better-auth/api"
import { serverEnv } from "@figtree/shared/env/server"
import { nextCookies } from "better-auth/next-js"
import { userConfig } from "./user.config"

const APP_URL = serverEnv.CLIENT_ORIGIN!
const IS_PROD = serverEnv.NODE_ENV === "production"

const authOptions = {
  appName: "Figtree",
  trustedOrigins: [APP_URL],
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
      clientId: serverEnv.GITHUB_CLIENT_ID as string,
      clientSecret: serverEnv.GITHUB_CLIENT_SECRET as string,
    },
    google: {
      clientId: serverEnv.GOOGLE_CLIENT_ID as string,
      clientSecret: serverEnv.GOOGLE_CLIENT_SECRET as string,
    },
  },
  advanced: {
    cookiePrefix: IS_PROD ? "__Secure-figtree" : "figtree",
    useSecureCookies: IS_PROD,
    defaultCookieAttributes: {
      httpOnly: true,
      secure: IS_PROD,
      sameSite: "lax",
    },
    database: {
      generateId: false,
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // slide the window once per day
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5-min client-side cache → fewer DB round-trips
    },
  },
  plugins: [
    organization(),
    admin(),
    twoFactor({
      issuer: "Figtree",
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
          serverEnv.NODE_ENV === "production"
            ? {}
            : console.log("Your verification code: ", otp)
        } else if (type === "forget-password") {
          // Send the OTP for email verification
        } else {
          return
        }
      },
    }),
    nextCookies(),
  ],
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-up/email") {
        return {
          context: {
            ...ctx,
            body: {
              ...ctx.body,
              image: `https://api.dicebear.com/9.x/thumbs/svg?seed=${ctx.body.email}`, // generate a unique avatar based on the user's email using Dicebear's API
            },
          },
        }
      }
    }),
  },
  ...userConfig,
} satisfies BetterAuthOptions

export const auth = betterAuth(authOptions)
