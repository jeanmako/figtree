import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@figtree/ui"],
  experimental: {
    turbopackFileSystemCacheForDev: false,
  },
}

export default nextConfig
