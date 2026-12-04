import { ObjectId, type WithId } from "mongodb";
import { getDb } from "@/lib/db/mongo";

export type Admin = { id: string; email: string; passwordHash: string; createdAt: string; passwordChangedAt: number };
type AdminDoc = { email: string; passwordHash: string; createdAt: Date; passwordChangedAt?: Date };

const admins = async () => (await getDb()).collection<AdminDoc>("admins");
// Emails are stored lowercased, so lookups are case-insensitive and the unique index holds.
const normalize = (email: string) => email.trim().toLowerCase();
const oid = (id: string) => (ObjectId.isValid(id) ? new ObjectId(id) : null);
const toAdmin = (d: WithId<AdminDoc>): Admin => ({ id: d._id.toHexString(), email: d.email, passwordHash: d.passwordHash, createdAt: d.createdAt.toISOString(), passwordChangedAt: Math.floor((d.passwordChangedAt?.getTime() ?? 0) / 1000) });

export async function findAdminByEmail(email: string): Promise<Admin | null> {
  const doc = await (await admins()).findOne({ email: normalize(email) });
  return doc && toAdmin(doc);
}

export async function findAdminById(id: string): Promise<Admin | null> {
  const _id = oid(id);
  if (!_id) return null;
  const doc = await (await admins()).findOne({ _id });
  return doc && toAdmin(doc);
}

export async function createAdmin(email: string, passwordHash: string): Promise<Admin> {
  const doc = { email: normalize(email), passwordHash, createdAt: new Date() };
  const { insertedId } = await (await admins()).insertOne(doc);
  return toAdmin({ _id: insertedId, ...doc });
}

export async function setPasswordHash(id: string, hash: string): Promise<boolean> {
  const _id = oid(id);
  if (!_id) return false;
  const { matchedCount } = await (await admins()).updateOne({ _id }, { $set: { passwordHash: hash, passwordChangedAt: new Date() } });
  return matchedCount === 1;
}

export async function countAdmins(): Promise<number> {
  return (await admins()).countDocuments({});
}
