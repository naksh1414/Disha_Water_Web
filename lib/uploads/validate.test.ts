import { describe, expect, it } from "vitest";
import { MAX_COVER_BYTES, validateCover } from "./validate";

const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0]);
const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0]);
const webp = new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]);
const f = (type: string, bytes: Uint8Array) => ({ type, size: bytes.length, name: "x", bytes });

describe("validateCover", () => {
  it("accepts real images", () => {
    expect(validateCover(f("image/png", png))).toEqual({ ok: true, ext: "png" });
    expect(validateCover(f("image/jpeg", jpg))).toEqual({ ok: true, ext: "jpg" });
    expect(validateCover(f("image/webp", webp))).toEqual({ ok: true, ext: "webp" });
  });
  it("rejects content that does not match the label", () => {
    expect(validateCover(f("image/png", new TextEncoder().encode("MZ not an image"))).ok).toBe(false);
    expect(validateCover(f("image/png", jpg)).ok).toBe(false);
  });
  it("rejects other types, empty files and oversize files", () => {
    expect(validateCover(f("application/pdf", png)).ok).toBe(false);
    expect(validateCover({ type: "image/png", size: 0, name: "x", bytes: new Uint8Array() }).ok).toBe(false);
    expect(validateCover({ type: "image/png", size: MAX_COVER_BYTES + 1, name: "x", bytes: png }).ok).toBe(false);
  });
});

import { validateVideoRequest, MAX_VIDEO_BYTES } from "./video";
describe("validateVideoRequest", () => {
  it("accepts mp4 and rejects other types, empty and oversize", () => {
    expect(validateVideoRequest({ type: "video/mp4", size: 10 })).toEqual({ ok: true, ext: "mp4" });
    expect(validateVideoRequest({ type: "image/png", size: 10 }).ok).toBe(false);
    expect(validateVideoRequest({ type: "video/mp4", size: 0 }).ok).toBe(false);
    expect(validateVideoRequest({ type: "video/mp4", size: MAX_VIDEO_BYTES + 1 }).ok).toBe(false);
  });
});
