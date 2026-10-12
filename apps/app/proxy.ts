import { NextRequest } from "next/server"

import { AppMiddleware } from "./lib/middleware/app"

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * 1. /api/ routes
     * 2. /_next/ (Next.js internals)
     * 3. Metadata files
     */
    "/((?!api/|_next/|favicon.ico|sitemap.xml|robots.txt|manifest.webmanifest).*)",
  ],
}

export default async function proxy(req: NextRequest) {
  return AppMiddleware(req)
}
