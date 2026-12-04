import { describe, expect, it } from "vitest";
import { hashPassword, passwordPolicy, verifyPassword } from "./password";

describe("password", () => {
  it("enforces the policy", () => {
    expect(passwordPolicy("short")).toMatch(/at least 10/);
    expect(passwordPolicy("a".repeat(10))).toBeNull();
    expect(passwordPolicy("a".repeat(73))).toMatch(/at most 72/);
  });
  it("hashes and verifies", async () => {
    const h = await hashPassword("correct horse battery");
    expect(await verifyPassword("correct horse battery", h)).toBe(true);
    expect(await verifyPassword("wrong", h)).toBe(false);
  });
  it("treats a malformed hash as a mismatch", async () => {
    expect(await verifyPassword("x", "garbage")).toBe(false);
  });
});
