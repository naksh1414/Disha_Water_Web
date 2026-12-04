import { describe, expect, it } from "vitest";
import { deviceType, isBot, visitorHash } from "./visitor";

describe("visitor", () => {
  it("flags bots and empty agents", () => {
    expect(isBot("")).toBe(true);
    expect(isBot("curl/8.4")).toBe(true);
    expect(isBot("Mozilla/5.0 (X11; Linux x86_64) Chrome/120 Safari/537")).toBe(false);
  });
  it("hashes differently per day and requires a secret", () => {
    expect(visitorHash("1.1.1.1", "ua", "2026-01-01", "s")).not.toBe(visitorHash("1.1.1.1", "ua", "2026-01-02", "s"));
    expect(() => visitorHash("1.1.1.1", "ua", "2026-01-01", "")).toThrow();
  });
  it("detects devices", () => {
    expect(deviceType("Mozilla/5.0 (iPhone) Mobile")).toBe("mobile");
    expect(deviceType("Mozilla/5.0 (iPad)")).toBe("tablet");
    expect(deviceType("Mozilla/5.0 (X11; Linux)")).toBe("desktop");
  });
});
