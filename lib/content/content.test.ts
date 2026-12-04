import { beforeEach, describe, expect, it } from "vitest";
import { defaultProducts, defaultProjects, defaultSettings } from "./defaults";
import { productSchema, projectSchema, settingsSchema, testimonialSchema } from "./schemas";
import { getProducts, getProjects, getSettings, getTestimonials, isKind } from "./store";

beforeEach(() => { delete process.env.MONGODB_URI; delete process.env.MONGODB_DB; });

describe("built-in content", () => {
  it("every default passes its schema", () => {
    for (const p of defaultProducts) expect(productSchema.safeParse(p).success, p.category).toBe(true);
    for (const p of defaultProjects) expect(projectSchema.safeParse(p).success, p.title).toBe(true);
    expect(settingsSchema.safeParse(defaultSettings).success).toBe(true);
    expect(defaultProducts).toHaveLength(7);
    expect(defaultProjects).toHaveLength(9);
  });
});

describe("public getters without a database", () => {
  it("serve the built-in content", async () => {
    expect((await getProducts()).map((p) => p.category)).toEqual(defaultProducts.map((p) => p.category));
    expect(await getProjects()).toHaveLength(9);
    expect(await getTestimonials()).toEqual([]);
    expect(await getSettings()).toEqual(defaultSettings);
  });
});

describe("schemas", () => {
  const ok = { category: "Bar Screen", description: "d", image: "/images/x.webp", items: [] };
  it("accepts empty optional lists", () => expect(productSchema.safeParse(ok).success).toBe(true));
  it("rejects an over-long description and a bad image", () => {
    expect(productSchema.safeParse({ ...ok, description: "x".repeat(4001) }).success).toBe(false);
    expect(productSchema.safeParse({ ...ok, image: "javascript:alert(1)" }).success).toBe(false);
  });
  it("requires exactly 4 home stats", () => {
    expect(settingsSchema.safeParse({ ...defaultSettings, homeStats: defaultSettings.homeStats.slice(0, 3) }).success).toBe(false);
  });
  it("rejects a quote over 600 characters", () => {
    expect(testimonialSchema.safeParse({ name: "A", quote: "x".repeat(601) }).success).toBe(false);
  });
  it("only known kinds reach the admin API", () => {
    expect(isKind("products")).toBe(true);
    expect(isKind("admins")).toBe(false);
    expect(isKind("constructor")).toBe(false);
  });
});
