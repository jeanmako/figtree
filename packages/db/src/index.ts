import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres"
import { serverEnv } from "@figtree/shared/env/server"
import * as schema from "./schemas"

declare global {
  var db: NodePgDatabase<typeof schema> | undefined
}

export let db: NodePgDatabase<typeof schema>
if (serverEnv.NODE_ENV === "production") {
  db = drizzle(serverEnv.DATABASE_URL, {
    schema,
  })
} else {
  if (!global.db)
    global.db = drizzle(serverEnv.DATABASE_URL, {
      schema,
    })

  db = global.db
}
