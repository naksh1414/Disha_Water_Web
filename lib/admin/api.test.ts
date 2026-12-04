import { describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/auth/require-admin", () => ({ requireAdmin: vi.fn(async (r: Request) => (r.headers.get("cookie") ? { adminId: "a", email: "a@b.c" } : Response.json({ error: "Not signed in." }, { status: 401 }))) }));

import { guardWrite, parseBody } from "./api";
import { productSchema } from "@/lib/content/schemas";

const req = (init: RequestInit & { url?: string } = {}) => new Request(init.url ?? "http://localhost/api/admin/products", { method: "POST", ...init });

describe("admin write guard", () => {
  it("401 when signed out", async () => expect(((await guardWrite(req())) as Response).status).toBe(401));
  it("403 for a cross-origin write, even when signed in", async () => {
    const r = await guardWrite(req({ headers: { origin: "https://evil.example", cookie: "dwt_admin=x" } }));
    expect((r as Response).status).toBe(403);
  });
  it("passes a same-origin signed-in write", async () => {
    const r = await guardWrite(req({ headers: { origin: "http://localhost", host: "localhost", cookie: "dwt_admin=x" } }));
    expect(r).toEqual({ adminId: "a", email: "a@b.c" });
  });
});

describe("parseBody", () => {
  it("400 with the field name on a schema error", async () => {
    const out = await parseBody(req({ body: JSON.stringify({ category: "", description: "d", image: "", items: [] }) }), productSchema);
    expect("error" in out && out.error.status).toBe(400);
    expect(await ("error" in out ? out.error.json() : null)).toMatchObject({ error: expect.stringContaining("category") });
  });
  it("400 on invalid JSON", async () => {
    const out = await parseBody(req({ body: "{nope" }), productSchema);
    expect("error" in out && out.error.status).toBe(400);
  });
});
