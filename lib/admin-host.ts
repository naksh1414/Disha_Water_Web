// Host-based routing for the admin subdomain (admin.dishawater.com): pure so it can be tested without Next.
// - admin host: every page path is served from /admin/*, clean URLs (/login, /products); /admin/* redirects to the clean path
// - main site host (dishawater.com, www): /admin/* redirects to the admin host
// - anything else (localhost, *.vercel.app previews): unchanged, /admin works as before
export type Routing = { action: "next" } | { action: "rewrite"; path: string } | { action: "redirect"; host?: string; path: string };

const hostname = (h: string) => h.toLowerCase().replace(/:\d+$/, "");
const isPage = (p: string) => !p.startsWith("/api/");

export function adminHostFor(env: string | undefined): string {
  return hostname(env || "admin.dishawater.com");
}

export function isAdminHost(host: string, adminHost: string): boolean {
  const h = hostname(host);
  return h === adminHost || h === "admin.localhost";
}

export function routeAdminHost(host: string, pathname: string, adminHost: string): Routing {
  const onAdmin = isAdminHost(host, adminHost);
  const inAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  if (onAdmin) {
    if (!isPage(pathname)) return { action: "next" };
    if (inAdmin) return { action: "redirect", path: pathname.slice("/admin".length) || "/" };
    return { action: "rewrite", path: pathname === "/" ? "/admin" : `/admin${pathname}` };
  }

  const parent = adminHost.replace(/^admin\./, "");
  const h = hostname(host);
  if (inAdmin && (h === parent || h === `www.${parent}`)) {
    return { action: "redirect", host: adminHost, path: pathname.slice("/admin".length) || "/" };
  }
  return { action: "next" };
}
