// Drizzle wraps driver errors in `cause` on newer versions
type PgErrorLike = { code?: string; constraint?: string }

const asPgError = (error: unknown): PgErrorLike | null => {
  const candidates = [error, (error as { cause?: unknown } | null)?.cause]
  for (const c of candidates) {
    if (typeof c === "object" && c !== null && "code" in c)
      return c as PgErrorLike
  }
  return null
}

export const isUniqueViolation = (error: unknown, constraint?: string) => {
  const pg = asPgError(error)
  return (
    pg?.code === "23505" &&
    (constraint === undefined || pg.constraint === constraint)
  )
}
