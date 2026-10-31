import type { NextConfig } from "next"

// Internal address first (server-to-server), public URL as fallback.
// Evaluated at build time, so both variables must exist in the build environment.
const apiUrl = process.env.SERVER_API_URL || process.env.NEXT_PUBLIC_SERVER_URL

if (!apiUrl) {
  throw new Error(
    "Set SERVER_API_URL or NEXT_PUBLIC_SERVER_URL: next.config.ts needs it for rewrites"
  )
}

const nextConfig: NextConfig = {
  // Workspace packages that export TypeScript source must be compiled by Next
  transpilePackages: ["@figtree/trpc", "@figtree/ui", "@figtree/shared"],

  async rewrites() {
    return [
      { source: "/api/trpc/:path*", destination: `${apiUrl}/trpc/:path*` },
      { source: "/api/auth/:path*", destination: `${apiUrl}/api/auth/:path*` },
    ]
  },
}

export default nextConfig
