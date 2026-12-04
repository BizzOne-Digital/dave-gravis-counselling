import { NextResponse, type NextRequest } from "next/server";

/**
 * Fast edge gate: bounces visitors without a session cookie away from admin
 * pages. Real session verification happens server-side in the admin layout
 * and in every admin API route.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/admin") && pathname !== "/admin/login" && !req.cookies.has("tou_session")) {
    const url = req.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };
