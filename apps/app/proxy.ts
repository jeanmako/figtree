import { NextRequest, NextResponse } from "next/server"

import { AppMiddleware } from "./lib/middleware/app"
import { parse } from "./lib/middleware/utils/parse-request"

export const config = {
  runtime: "nodejs",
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
  const { surface } = parse(req)

  if (surface === "app") {
    return AppMiddleware(req)
  }

  if (surface === "public") {
    return NextResponse.next()
  }

  if (surface === "api") {
    // API middleware will go here.
    return NextResponse.next()
  }

  return NextResponse.next()
}
