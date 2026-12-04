import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createSessionToken, readSessionToken } from "./session";

const SECRET = "x".repeat(40);
beforeEach(() => { process.env.SESSION_SECRET = SECRET; });
afterEach(() => { delete process.env.SESSION_SECRET; });

describe("session token", () => {
  it("round trips the admin id", async () => {
    const got = await readSessionToken(await createSessionToken("abc123"));
    expect(got?.adminId).toBe("abc123");
    expect(got?.issuedAt).toBeGreaterThan(1_700_000_000);
  });
  it("rejects missing, garbage and tampered tokens", async () => {
    expect(await readSessionToken(undefined)).toBeNull();
    expect(await readSessionToken("not.a.jwt")).toBeNull();
    const t = await createSessionToken("abc123");
    expect(await readSessionToken(t.slice(0, -2) + (t.endsWith("aa") ? "bb" : "aa"))).toBeNull();
  });
  it("rejects a token signed with another secret", async () => {
    const t = await createSessionToken("abc123");
    process.env.SESSION_SECRET = "y".repeat(40);
    expect(await readSessionToken(t)).toBeNull();
  });
  it("throws when the secret is missing or short", async () => {
    process.env.SESSION_SECRET = "short";
    await expect(createSessionToken("a")).rejects.toThrow(/32 characters/);
    delete process.env.SESSION_SECRET;
    await expect(readSessionToken("anything")).rejects.toThrow(/not set/);
  });
});
