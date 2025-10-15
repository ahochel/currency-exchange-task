import { type NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Leave next routes and static files
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.match(/\.(.*)$/) // match files like .png, .jpg, .svg, .css, .js
  ) {
    return NextResponse.next();
  }

  // Everything else rewrite to entry point
  return NextResponse.rewrite(new URL("/", req.url));
}
