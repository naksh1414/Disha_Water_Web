// Copies the new built-in text and image paths into the live database.
// Preview (changes nothing): npx tsx --env-file=.env.local scripts/apply-content-update.ts
// Apply:                     npx tsx --env-file=.env.local scripts/apply-content-update.ts --yes
// Fields you edited in admin are kept. Nothing is deleted: documents that are not certificates are only unpublished.
// Before applying, the affected rows are saved to content-backup-<time>.json in the current folder.
import fs from "node:fs";
import { getDb } from "@/lib/db/mongo";
import { plan, type Change } from "@/lib/content/update";
import changes from "./content-update.json";

async function main() {
  const db = await getDb();
  const list = changes as unknown as Change[];
  const rows: Parameters<typeof plan>[1] = {};
  for (const kind of new Set(list.map((c) => c.kind))) {
    rows[kind] = (await db.collection(kind).find({}).toArray()) as never;
    if (rows[kind].length === 0) console.log(`${kind}: nothing saved in the database, so the site already shows the built-in content.`);
  }
  const { steps, missing } = plan(list.filter((c) => rows[c.kind].length > 0), rows);
  for (const s of steps) console.log(`${s.name}\n   update: ${Object.keys(s.set).join(", ") || "none"}${s.kept.length ? `\n   kept your edit: ${s.kept.join(", ")}` : ""}`);
  if (missing.length) console.log(`\nNot matched, please check in admin:\n   ${missing.join("\n   ")}`);
  const todo = steps.filter((s) => Object.keys(s.set).length > 0);
  if (!process.argv.includes("--yes")) { console.log(`\nPreview only: ${todo.length} rows would change. Run again with --yes to apply.`); return; }
  if (todo.length === 0) { console.log("\nNothing to change."); return; }
  const file = `content-backup-${Date.now()}.json`;
  fs.writeFileSync(file, JSON.stringify(todo.map((s) => ({ kind: s.kind, row: rows[s.kind].find((r) => r._id === s.id) })), null, 2));
  for (const s of todo) await db.collection(s.kind).updateOne({ _id: s.id as never }, { $set: { ...s.set, updatedAt: new Date() } });
  console.log(`\nUpdated ${todo.length} rows. Backup of the old rows: ${file}`);
}
main().then(() => process.exit(0)).catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
