import type { BetterAuthOptions } from "better-auth"

export const userConfig = {
  user: {
    additionalFields: {
      role: {
        type: ["user", "client", "admin"],
        required: false,
        defaultValue: "user",
        input: false,
      },

      defaultWorkspaceSlug: {
        type: "string",
        required: false,
        input: false,
      },
    },
  },
} satisfies BetterAuthOptions
