const url = process.env.SERVER_API_URL ?? process.env.NEXT_PUBLIC_SERVER_URL
if (!url) throw new Error("Set SERVER_API_URL or NEXT_PUBLIC_SERVER_URL")

/** Internal address when available (skips DNS/TLS/CDN), public URL otherwise. */
export const API_URL = url.replace(/\/$/, "")
