import { MongoClient, type Db } from "mongodb";

// On globalThis so Next dev hot reload reuses one client instead of leaking connections.
const g = globalThis as typeof globalThis & { _dwtMongo?: Promise<MongoClient>; _dwtIndexes?: Promise<void>; _dwtFailedAt?: number };

// After a failed connect, fail fast for a while so an outage costs one slow request, not one per call.
const COOLDOWN_MS = 30_000;

// Public pages call this first so a site without a database skips straight to built-in content.
export const hasDb = (): boolean => !!process.env.MONGODB_URI && !!process.env.MONGODB_DB;

// Call when an operation on an already-connected client fails (server went away): drop the client and start the cooldown.
export function noteDbFailure(): void {
  g._dwtMongo = undefined;
  g._dwtIndexes = undefined;
  g._dwtFailedAt = Date.now();
}

async function connect(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  const name = process.env.MONGODB_DB;
  if (!name) throw new Error("MONGODB_DB is not set");
  // maxPoolSize: each serverless instance keeps few connections, so many instances do not exhaust Atlas.
  if (g._dwtFailedAt && Date.now() - g._dwtFailedAt < COOLDOWN_MS && !g._dwtMongo) throw new Error("Database unavailable (recent connection failure)");
  g._dwtMongo ??= MongoClient.connect(uri, { maxPoolSize: 10, serverSelectionTimeoutMS: 2500 }).catch((e) => {
    g._dwtMongo = undefined;
    g._dwtFailedAt = Date.now();
    throw e;
  });
  return (await g._dwtMongo).db(name);
}

async function ensureIndexes(): Promise<void> {
  const db = await connect();
  await db.collection("admins").createIndex({ email: 1 }, { unique: true });
  await db.collection("enquiries").createIndex({ createdAt: -1, read: 1 });
  await db.collection("rate_limits").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  await db.collection("rate_limits").createIndex({ key: 1, windowStart: 1 }, { unique: true });
  // 13 months at 30 days each.
  await db.collection("events").createIndex({ createdAt: 1 }, { expireAfterSeconds: 13 * 30 * 24 * 60 * 60 });
  for (const c of ["products", "projects", "testimonials"]) await db.collection(c).createIndex({ order: 1 });
}

// Indexes are created lazily, once per process.
export async function getDb(): Promise<Db> {
  const db = await connect();
  g._dwtIndexes ??= ensureIndexes().catch((e) => {
    g._dwtIndexes = undefined;
    throw e;
  });
  await g._dwtIndexes;
  return db;
}
