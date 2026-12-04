import { NextResponse, type NextRequest } from "next/server";
import { adminHostFor, isAdminHost, routeAdminHost } from "@/lib/admin-host";
import { readSessionToken, SESSION_COOKIE } from "@/lib/auth/session";

// Two jobs: (1) host routing so the admin lives at admin.dishawater.com, (2) the session gate for admin pages and APIs.
// JWT check only (jose): no bcrypt, no Mongo here. Routes re-check with requireAdmin.
export async function middleware(request: NextRequest): Promise<NextResponse> {
  const { pathname, search } = request.nextUrl;
  const host = request.headers.get("host") ?? "";
  const adminHost = adminHostFor(process.env.ADMIN_HOST);
  const onAdmin = isAdminHost(host, adminHost);

  const route = routeAdminHost(host, pathname, adminHost);
  if (route.action === "redirect") {
    const url = request.nextUrl.clone();
    if (route.host) {
      url.host = route.host;
      url.port = "";
      url.protocol = "https:";
    }
    url.pathname = route.path;
    return NextResponse.redirect(url);
  }

  // The path the app will actually serve (after a rewrite on the admin host).
  const served = route.action === "rewrite" ? route.path : pathname;
  const gated = served === "/admin" || served.startsWith("/admin/") || served.startsWith("/api/admin/");
  if (!gated) return NextResponse.next();

  const isLogin = served === "/admin/login" || (served === "/api/admin/login" && request.method === "POST");
  if (!isLogin && !(await readSessionToken(request.cookies.get(SESSION_COOKIE)?.value))) {
    if (served.startsWith("/api/")) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
    const to = request.nextUrl.clone();
    to.pathname = onAdmin ? "/login" : "/admin/login";
    to.search = "";
    return NextResponse.redirect(to);
  }

  if (route.action === "rewrite") {
    const url = request.nextUrl.clone();
    url.pathname = route.path;
    url.search = search;
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

// Everything except Next internals and static files, because the admin host rewrites ordinary page paths.
export const config = {
  matcher: ["/((?!_next/|images/|uploads/|icon.svg|robots.txt|sitemap.xml|favicon.ico).*)"],
};
