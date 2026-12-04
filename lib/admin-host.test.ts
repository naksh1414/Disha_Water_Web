import { describe, expect, it } from "vitest";
import { adminHostFor, routeAdminHost } from "./admin-host";

const A = adminHostFor(undefined);

describe("routeAdminHost", () => {
  it("serves clean admin URLs on the admin host", () => {
    expect(routeAdminHost("admin.dishawater.com", "/login", A)).toEqual({ action: "rewrite", path: "/admin/login" });
    expect(routeAdminHost("admin.dishawater.com", "/", A)).toEqual({ action: "rewrite", path: "/admin" });
    expect(routeAdminHost("admin.dishawater.com", "/products/new", A)).toEqual({ action: "rewrite", path: "/admin/products/new" });
  });
  it("redirects /admin/* to the clean path on the admin host", () => {
    expect(routeAdminHost("admin.dishawater.com", "/admin/products", A)).toEqual({ action: "redirect", path: "/products" });
    expect(routeAdminHost("admin.dishawater.com", "/admin", A)).toEqual({ action: "redirect", path: "/" });
  });
  it("never rewrites API paths", () => {
    expect(routeAdminHost("admin.dishawater.com", "/api/admin/login", A)).toEqual({ action: "next" });
  });
  it("does not serve the public site on the admin host", () => {
    expect(routeAdminHost("admin.dishawater.com", "/about", A)).toEqual({ action: "rewrite", path: "/admin/about" });
  });
  it("sends /admin on the public domain to the admin host", () => {
    expect(routeAdminHost("www.dishawater.com", "/admin/login", A)).toEqual({ action: "redirect", host: "admin.dishawater.com", path: "/login" });
    expect(routeAdminHost("dishawater.com", "/admin", A)).toEqual({ action: "redirect", host: "admin.dishawater.com", path: "/" });
  });
  it("leaves the public site, localhost and previews alone", () => {
    expect(routeAdminHost("www.dishawater.com", "/about", A)).toEqual({ action: "next" });
    expect(routeAdminHost("localhost:3000", "/admin/login", A)).toEqual({ action: "next" });
    expect(routeAdminHost("disha-water-abc.vercel.app", "/admin", A)).toEqual({ action: "next" });
  });
  it("works on admin.localhost and ignores the port", () => {
    expect(routeAdminHost("admin.localhost:3000", "/login", A)).toEqual({ action: "rewrite", path: "/admin/login" });
  });
});
