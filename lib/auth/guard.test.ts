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
