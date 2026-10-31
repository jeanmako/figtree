export type CreateContextOptions = {
  headers: Headers
  ip?: string
}

export async function createContext({ headers, ip }: CreateContextOptions) {
  return {
    headers,
    ip,
  }
}

export type Context = Awaited<ReturnType<typeof createContext>>
