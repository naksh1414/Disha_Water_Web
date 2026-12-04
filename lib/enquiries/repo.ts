import { ObjectId } from "mongodb";
import { getDb, hasDb, noteDbFailure } from "@/lib/db/mongo";
import type { EnquiryInput } from "./schema";

export type Enquiry = EnquiryInput & { id: string; read: boolean; createdAt: string };

// Never throws: a database problem must not stop the visitor's enquiry from being emailed.
export async function saveEnquiry(e: EnquiryInput): Promise<string | null> {
  if (!hasDb()) return null;
  try {
    const { insertedId } = await (await getDb()).collection("enquiries").insertOne({ ...e, read: false, createdAt: new Date() });
    return insertedId.toHexString();
  } catch (err) {
    noteDbFailure();
    console.error("enquiries: could not save:", err instanceof Error ? err.message : "unknown error");
    return null;
  }
}

export async function listEnquiries(page: number, size: number): Promise<{ rows: Enquiry[]; total: number }> {
  const c = (await getDb()).collection("enquiries");
  const [docs, total] = await Promise.all([c.find({}).sort({ createdAt: -1 }).skip((page - 1) * size).limit(size).toArray(), c.countDocuments()]);
  // Plain objects only: an ObjectId cannot be passed from a server component to a client component.
  return {
    total,
    rows: docs.map(({ _id, createdAt, ...rest }) => ({ ...(rest as unknown as Omit<Enquiry, "id" | "createdAt">), id: _id.toHexString(), createdAt: (createdAt as Date).toISOString() })),
  };
}

export async function setEnquiryRead(id: string, read: boolean): Promise<boolean> {
  if (!ObjectId.isValid(id)) return false;
  const { matchedCount } = await (await getDb()).collection("enquiries").updateOne({ _id: new ObjectId(id) }, { $set: { read } });
  return matchedCount === 1;
}

export async function countUnread(): Promise<number> {
  if (!hasDb()) return 0;
  try {
    return await (await getDb()).collection("enquiries").countDocuments({ read: false });
  } catch {
    return 0;
  }
}
