import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/auth/admin-repo", () => ({ findAdminById: vi.fn(async () => null) }));
vi.mock("next/headers", () => ({ cookies: vi.fn() }));
vi.mock("next/navigation", () => ({ redirect: vi.fn() }));

import { requireAdmin } from "./require-admin";

describe("requireAdmin", () => {
  it("returns 401 with no cookie", async () => {
    process.env.SESSION_SECRET = "x".repeat(40);
    const res = await requireAdmin(new Request("http://localhost/api/admin/x"));
    expect(res).toBeInstanceOf(Response);
    expect((res as Response).status).toBe(401);
  });
  it("returns 401 for a garbage cookie", async () => {
    process.env.SESSION_SECRET = "x".repeat(40);
    const res = await requireAdmin(new Request("http://localhost/api/admin/x", { headers: { cookie: "dwt_admin=junk" } }));
    expect((res as Response).status).toBe(401);
  });
});

describe("session invalidation after a password change", () => {
  it("rejects a token issued before passwordChangedAt and accepts one issued after", async () => {
    vi.resetModules();
    process.env.SESSION_SECRET = "x".repeat(40);
    vi.doMock("@/lib/auth/admin-repo", () => ({ findAdminById: vi.fn(async () => ({ id: "a1", email: "a@b.c", passwordHash: "h", createdAt: "", passwordChangedAt: Math.floor(Date.now() / 1000) + 100 })) }));
    const { createSessionToken } = await import("./session");
    const { resolve } = await import("./require-admin");
    expect(await resolve(await createSessionToken("a1"))).toBeNull();
    vi.doMock("@/lib/auth/admin-repo", () => ({ findAdminById: vi.fn(async () => ({ id: "a1", email: "a@b.c", passwordHash: "h", createdAt: "", passwordChangedAt: 0 })) }));
    vi.resetModules();
    const again = await import("./require-admin");
    const mk = await import("./session");
    expect(await again.resolve(await mk.createSessionToken("a1"))).toEqual({ adminId: "a1", email: "a@b.c" });
  });
});
