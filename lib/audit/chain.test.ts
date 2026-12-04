import { describe, expect, it } from "vitest";
import { hashOf, type AuditEntry } from "./repo";

const base: Omit<AuditEntry, "prevHash" | "hash"> = { seq: 1, at: new Date("2026-01-01T00:00:00Z"), actorId: "a", actorEmail: "x@y.z", action: "login_success", targetType: null, targetId: null, targetLabel: null, ip: "1.1.1.1" };

describe("audit hash chain", () => {
  const h = hashOf("0".repeat(64), base);
  it("is deterministic", () => expect(hashOf("0".repeat(64), base)).toBe(h));
  it("changes when any field or the previous hash changes", () => {
    expect(hashOf("0".repeat(64), { ...base, actorEmail: "other@y.z" })).not.toBe(h);
    expect(hashOf("0".repeat(64), { ...base, seq: 2 })).not.toBe(h);
    expect(hashOf("1".repeat(64), base)).not.toBe(h);
  });
});
