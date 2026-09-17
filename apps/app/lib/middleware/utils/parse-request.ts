import { NextRequest } from "next/server"

import {
  CURRENT_DOMAINS,
  FigtreeSurface,
} from "@figtree/shared/constants/domain"

export function normalizeHostname(host: string) {
  return (
    host
      .split(":")[0]
      ?.replace(/^www\./, "")
      .toLowerCase() ?? ""
  )
}

export function parse(req: NextRequest) {
  const host = req.headers.get("host") ?? ""
  const hostname = normalizeHostname(host)

  const path = req.nextUrl.pathname

  const searchParams = req.nextUrl.searchParams.toString()
  const searchParamsString = searchParams.length > 0 ? `?${searchParams}` : ""

  const searchParamsObj = Object.fromEntries(req.nextUrl.searchParams)

  const fullPath = `${path}${searchParamsString}`

  let surface: FigtreeSurface = "unknown"

  if (hostname === CURRENT_DOMAINS.app) {
    surface = "app"
  } else if (hostname === CURRENT_DOMAINS.api) {
    surface = "api"
  } else if (hostname === CURRENT_DOMAINS.public) {
    surface = "public"
  }

  return {
    host,
    hostname,
    surface,
    path,
    fullPath,
    searchParamsObj,
    searchParamsString,
  }
}
