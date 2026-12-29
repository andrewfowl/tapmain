import { NextResponse, type NextRequest } from "next/server"
import { updateSession } from "@/lib/supabase/middleware"

function prefersMarkdown(accept: string | null) {
  if (!accept) return false
  return /(^|,)\s*text\/markdown\b/i.test(accept) && !/(^|,)\s*text\/html\b/i.test(accept)
}

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/") {
    const response = prefersMarkdown(request.headers.get("accept"))
      ? NextResponse.rewrite(new URL("/index.md", request.url))
      : NextResponse.next()
    response.headers.set("Vary", "Accept")
    return response
  }
  return await updateSession(request)
}

export const config = {
  matcher: ["/", "/dashboard/:path*", "/admin/:path*", "/auth/:path*"],
}
