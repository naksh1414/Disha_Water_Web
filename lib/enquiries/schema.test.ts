import { describe, expect, it } from "vitest";
import { enquirySchema } from "./schema";

const ok = { name: " Asha ", email: "a@b.co", message: "Hi" };

describe("enquirySchema", () => {
  it("trims and defaults optional fields", () => {
    expect(enquirySchema.parse(ok)).toMatchObject({ name: "Asha", phone: "", company: "", service: "", source: "contact" });
  });
  it("requires a name, valid email and message", () => {
    expect(enquirySchema.safeParse({ ...ok, name: " " }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...ok, email: "nope" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...ok, message: "" }).success).toBe(false);
  });
  it("rejects over-long fields and unknown sources", () => {
    expect(enquirySchema.safeParse({ ...ok, message: "x".repeat(4001) }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...ok, source: "other" }).success).toBe(false);
  });
});
