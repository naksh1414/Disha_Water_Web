import { ObjectId } from "mongodb";
import { getDb, hasDb, noteDbFailure } from "@/lib/db/mongo";
import { defaultProducts, defaultProjects, defaultSettings } from "./defaults";
import { productSchema, projectSchema, settingsSchema, testimonialSchema, type Product, type Project, type SettingsInput, type Testimonial, type WithId } from "./schemas";
import type { ZodType } from "zod";

// kind -> collection, schema and built-in fallback. Anything not listed here is not reachable from the admin API.
export const KINDS = {
  products: { schema: productSchema as ZodType<Record<string, unknown>>, defaults: defaultProducts as Record<string, unknown>[] },
  projects: { schema: projectSchema as ZodType<Record<string, unknown>>, defaults: defaultProjects as Record<string, unknown>[] },
  testimonials: { schema: testimonialSchema as ZodType<Record<string, unknown>>, defaults: [] as Record<string, unknown>[] },
} as const;
export type Kind = keyof typeof KINDS;
export const isKind = (k: string): k is Kind => Object.prototype.hasOwnProperty.call(KINDS, k);

const oid = (id: string) => (ObjectId.isValid(id) ? new ObjectId(id) : null);
const withId = <T>(d: { _id: ObjectId } & Record<string, unknown>): WithId<T> => {
  const { _id, ...rest } = d;
  return { id: _id.toHexString(), ...rest } as WithId<T>;
};
const withDefaultIds = <T>(rows: Record<string, unknown>[]): WithId<T>[] => rows.map((r, i) => ({ id: `default-${i}`, ...r }) as WithId<T>);

// Public read: published rows by order. No DB or a read error shows the built-in content, but a collection
// that was seeded and later emptied by the admin stays empty (the admin removed it on purpose).
async function readPublished<T>(kind: Kind): Promise<WithId<T>[]> {
  const fallback = () => withDefaultIds<T>(KINDS[kind].defaults.filter((d) => d.published !== false));
  if (!hasDb()) return fallback();
  try {
    const db = await getDb();
    const docs = await db.collection(kind).find({ published: true }).sort({ order: 1, _id: 1 }).toArray();
    if (docs.length === 0 && !(await db.collection("meta").findOne({ _id: `seeded:${kind}` as never }))) return fallback();
    return docs.map((d) => withId<T>(d as never));
  } catch (e) {
    noteDbFailure();
    console.error(`content: ${kind} read failed, using built-in content:`, e instanceof Error ? e.message : "unknown error");
    return fallback();
  }
}

export const getProducts = () => readPublished<Product>("products");
export const getProjects = () => readPublished<Project>("projects");
export const getTestimonials = () => readPublished<Testimonial>("testimonials");

export async function getSettings(): Promise<SettingsInput> {
  if (!hasDb()) return defaultSettings;
  try {
    const doc = await (await getDb()).collection("settings").findOne({ _id: "site" as never });
    const parsed = settingsSchema.safeParse(doc ?? {});
    return doc && parsed.success ? parsed.data : defaultSettings;
  } catch (e) {
    noteDbFailure();
    console.error("content: settings read failed, using built-in values:", e instanceof Error ? e.message : "unknown error");
    return defaultSettings;
  }
}

// A collection the admin has not touched yet shows the built-in rows on the site. Copy them into the database
// the first time the admin looks at or changes it, so what the admin sees is what the site shows.
async function ensureSeeded(kind: Kind): Promise<void> {
  const db = await getDb();
  const marker = { _id: `seeded:${kind}` as never };
  if (await db.collection("meta").findOne(marker)) return;
  const rows = KINDS[kind].defaults;
  if ((await db.collection(kind).countDocuments()) === 0 && rows.length) await db.collection(kind).insertMany(rows.map((r) => ({ ...r, createdAt: new Date() })));
  await db.collection("meta").updateOne(marker, { $set: { at: new Date() } }, { upsert: true });
}

// ---- admin side: includes unpublished rows, throws on DB errors ----
export async function listAll<T>(kind: Kind): Promise<WithId<T>[]> {
  await ensureSeeded(kind);
  const docs = await (await getDb()).collection(kind).find({}).sort({ order: 1, _id: 1 }).toArray();
  return docs.map((d) => withId<T>(d as never));
}

export async function getOne<T>(kind: Kind, id: string): Promise<WithId<T> | null> {
  const _id = oid(id);
  if (!_id) return null;
  const d = await (await getDb()).collection(kind).findOne({ _id });
  return d && withId<T>(d as never);
}

export async function createOne(kind: Kind, data: Record<string, unknown>): Promise<string> {
  await ensureSeeded(kind);
  const db = await getDb();
  const { insertedId } = await db.collection(kind).insertOne({ ...data, createdAt: new Date() });
  // The admin now owns this collection: stop falling back to the built-in rows.
  await db.collection("meta").updateOne({ _id: `seeded:${kind}` as never }, { $set: { at: new Date() } }, { upsert: true });
  return insertedId.toHexString();
}

export async function updateOne(kind: Kind, id: string, data: Record<string, unknown>): Promise<boolean> {
  const _id = oid(id);
  if (!_id) return false;
  const { matchedCount } = await (await getDb()).collection(kind).updateOne({ _id }, { $set: { ...data, updatedAt: new Date() } });
  return matchedCount === 1;
}

export async function deleteOne(kind: Kind, id: string): Promise<boolean> {
  const _id = oid(id);
  if (!_id) return false;
  const { deletedCount } = await (await getDb()).collection(kind).deleteOne({ _id });
  return deletedCount === 1;
}

export async function saveSettings(data: SettingsInput): Promise<void> {
  await (await getDb()).collection("settings").updateOne({ _id: "site" as never }, { $set: { ...data, updatedAt: new Date() } }, { upsert: true });
}

// Used by the seed script and the admin: a collection is "seeded" once the admin owns it.
export async function seedIfEmpty(): Promise<Record<string, string>> {
  const db = await getDb();
  const report: Record<string, string> = {};
  for (const kind of Object.keys(KINDS) as Kind[]) {
    const marked = await db.collection("meta").findOne({ _id: `seeded:${kind}` as never });
    const count = await db.collection(kind).countDocuments();
    if (marked || count > 0) { report[kind] = "skipped (already has data)"; continue; }
    const rows = KINDS[kind].defaults;
    if (rows.length) await db.collection(kind).insertMany(rows.map((r) => ({ ...r, createdAt: new Date() })));
    await db.collection("meta").updateOne({ _id: `seeded:${kind}` as never }, { $set: { at: new Date() } }, { upsert: true });
    report[kind] = `seeded ${rows.length}`;
  }
  const has = await db.collection("settings").findOne({ _id: "site" as never });
  if (!has) { await saveSettings(defaultSettings); report.settings = "seeded"; } else report.settings = "skipped (already has data)";
  return report;
}
