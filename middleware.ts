import { NextResponse, type NextRequest } from "next/server";
import { readSessionToken, SESSION_COOKIE } from "@/lib/auth/session";

// Session gate for the admin pages (/admin/*) and APIs (/api/admin/*).
// JWT check only (jose): no bcrypt, no Mongo here. Routes re-check with requireAdmin.
export async function middleware(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl;
  const gated = pathname === "/admin" || pathname.startsWith("/admin/") || pathname.startsWith("/api/admin/");
  if (!gated) return NextResponse.next();

  const isLogin = pathname === "/admin/login" || (pathname === "/api/admin/login" && request.method === "POST");
  if (!isLogin && !(await readSessionToken(request.cookies.get(SESSION_COOKIE)?.value))) {
    if (pathname.startsWith("/api/")) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
    const to = request.nextUrl.clone();
    to.pathname = "/admin/login";
    to.search = "";
    return NextResponse.redirect(to);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
