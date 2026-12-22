import { ObjectId } from "mongodb";
import { getDb, hasDb, noteDbFailure } from "@/lib/db/mongo";
import { defaultCertificates, defaultGallery, defaultIndustries, defaultSolutions, defaultServices, defaultProducts, defaultProjects, defaultSettings } from "./defaults";
import { certificateSchema, galleryPhotoSchema, type GalleryPhoto, industrySchema, solutionSchema, type Solution, serviceSchema, type Industry, type Service, videoSchema, type Video, productSchema, projectSchema, settingsSchema, testimonialSchema, type Certificate, type Product, type Project, type SettingsInput, type Testimonial, type WithId } from "./schemas";
import type { ZodType } from "zod";

// kind -> collection, schema and built-in fallback. Anything not listed here is not reachable from the admin API.
export const KINDS = {
  products: { schema: productSchema as ZodType<Record<string, unknown>>, defaults: defaultProducts as Record<string, unknown>[] },
  projects: { schema: projectSchema as ZodType<Record<string, unknown>>, defaults: defaultProjects as Record<string, unknown>[] },
  certificates: { schema: certificateSchema as ZodType<Record<string, unknown>>, defaults: defaultCertificates as Record<string, unknown>[] },
  services: { schema: serviceSchema as ZodType<Record<string, unknown>>, defaults: defaultServices as Record<string, unknown>[] },
  industries: { schema: industrySchema as ZodType<Record<string, unknown>>, defaults: defaultIndustries as Record<string, unknown>[] },
  solutions: { schema: solutionSchema as ZodType<Record<string, unknown>>, defaults: defaultSolutions as Record<string, unknown>[] },
  gallery: { schema: galleryPhotoSchema as ZodType<Record<string, unknown>>, defaults: defaultGallery as Record<string, unknown>[] },
  videos: { schema: videoSchema as ZodType<Record<string, unknown>>, defaults: [] as Record<string, unknown>[] },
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
// Cursor pagination over (order, _id): a cursor is "<order>:<id>" and the next page is everything after it.
// Without a database the built-in rows are paged the same way, using their position as the id.
export async function getCertificatesPage(cursor: string | null, limit: number): Promise<{ items: Certificate[]; nextCursor: string | null; total: number }> {
  const m = cursor?.match(/^(\d+):([\w-]+)$/);
  const after = m ? { order: Number(m[1]), id: m[2] } : null;
  const cut = (rows: Certificate[], total: number) => ({ items: rows.slice(0, limit), nextCursor: rows.length > limit ? `${rows[limit - 1].order}:${rows[limit - 1].id}` : null, total });
  const fallback = () => {
    const rows = withDefaultIds<Certificate>(KINDS.certificates.defaults.filter((d) => d.published !== false));
    const total = rows.length;
    const pos = (r: Certificate) => Number(r.id.replace("default-", ""));
    return cut(rows.filter((r) => !after || r.order > after.order || (r.order === after.order && pos(r) > Number(after.id.replace("default-", "")))), total);
  };
  if (!hasDb()) return fallback();
  try {
    const db = await getDb();
    const filter: Record<string, unknown> = { published: true };
    if (after) {
      const _id = oid(after.id);
      if (!_id) return { items: [], nextCursor: null, total: 0 };
      filter.$or = [{ order: { $gt: after.order } }, { order: after.order, _id: { $gt: _id } }];
    }
    const docs = await db.collection("certificates").find(filter).sort({ order: 1, _id: 1 }).limit(limit + 1).toArray();
    if (docs.length === 0 && !after && !(await db.collection("meta").findOne({ _id: "seeded:certificates" as never }))) return fallback();
    return cut(docs.map((d) => withId<Certificate>(d as never)), await db.collection("certificates").countDocuments({ published: true }));
  } catch (e) {
    noteDbFailure();
    console.error("content: certificates page read failed, using built-in content:", e instanceof Error ? e.message : "unknown error");
    return fallback();
  }
}

export const getServices = () => readPublished<Service>("services");
export const getIndustries = () => readPublished<Industry>("industries");
export const getSolutions = () => readPublished<Solution>("solutions");
export const getGallery = () => readPublished<GalleryPhoto>("gallery");
export const getVideos = () => readPublished<Video>("videos");
export const getCertificates = () => readPublished<Certificate>("certificates");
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

// Row counts for the admin dashboard. Does not seed: a collection the admin has never opened counts the built-in rows the site shows.
export async function countKinds(kinds: Kind[]): Promise<Record<string, number>> {
  const db = await getDb();
  const seeded = new Set((await db.collection("meta").find({ _id: { $in: kinds.map((k) => `seeded:${k}`) } as never }).toArray()).map((d) => String(d._id)));
  const entries = await Promise.all(kinds.map(async (k) => [k, seeded.has(`seeded:${k}`) ? await db.collection(k).countDocuments() : KINDS[k].defaults.length] as const));
  return Object.fromEntries(entries);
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
