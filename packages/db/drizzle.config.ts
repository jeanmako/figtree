import { defineConfig } from "drizzle-kit"
import { serverEnv } from "@figtree/shared/env/server"

export default defineConfig({
  schema: "./src/schemas/index.ts",
  out: "./migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: serverEnv.DATABASE_URL,
  },
  verbose: true,
  strict: true,
})
