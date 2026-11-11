import { defineConfig } from "eslint/config"
import { nextJsConfig } from "@figtree/eslint-config/next-js"

export default defineConfig(
  nextJsConfig,

  {
    name: "figtree/app-import-boundaries",
    files: ["**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "@figtree/auth",
              allowTypeImports: true,
              message: "Use @figtree/auth/access, /constants or /types.",
            },
            {
              name: "@figtree/db",
              allowTypeImports: true,
              message: "The web has no database. Go through the API.",
            },
            {
              name: "@figtree/modules",
              allowTypeImports: true,
              message: "Server-only.",
            },
            {
              name: "@figtree/shared/env/server",
              message: "The web holds no server secrets. Use lib/api.ts.",
            },
            {
              name: "@figtree/trpc/server",
              allowTypeImports: true,
              message: "Type imports only (AppRouter).",
            },
          ],
        },
      ],
    },
  }
)
