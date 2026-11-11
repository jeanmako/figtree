import { drizzle } from "drizzle-orm/node-postgres"
import { Pool } from "pg"
import * as schema from "./schemas"

export function createDb(connectionString: string) {
  const pool = new Pool({ connectionString })

  const db = drizzle(pool, { schema })

  return { db, pool }
}

export type Database = ReturnType<typeof createDb>["db"]

export type Transaction = Parameters<Parameters<Database["transaction"]>[0]>[0]

/**
 * The root database connection or a transaction.
 * Repositories can use either as their executor.
 */
export type Executor = Database | Transaction
