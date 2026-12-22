// One-off: clears the industries collection so the site shows the built-in Pharma, Dairy, Dyeing and Sugar rows again.
// DESTRUCTIVE: deletes every industry saved in the database (and any edits made in admin). Run with --yes against the target DB.
import { getDb } from "@/lib/db/mongo";

async function main() {
  const db = await getDb();
  const n = await db.collection("industries").countDocuments();
  if (!process.argv.includes("--yes")) { console.log(`Would delete ${n} industries and the seeded:industries marker. Re-run with --yes.`); return; }
  await db.collection("industries").deleteMany({});
  await db.collection("meta").deleteOne({ _id: "seeded:industries" as never });
  console.log(`Deleted ${n} industries. Site now shows the built-in defaults until you edit them in admin.`);
}
main().then(() => process.exit(0)).catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
