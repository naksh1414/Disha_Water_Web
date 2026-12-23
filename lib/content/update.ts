// Works out which saved rows can take the new built-in copy. A field changes only when the saved value is still
// the old built-in text, so anything edited in admin is left alone. Used by scripts/apply-content-update.ts.
export type Change = { kind: string; find: Record<string, [unknown, unknown]>; set: Record<string, [unknown, unknown]> };
type Row = Record<string, unknown> & { _id: unknown };
export type Step = { kind: string; id: unknown; name: string; set: Record<string, unknown>; kept: string[] };

const same = (a: unknown, b: unknown) => JSON.stringify(a ?? "") === JSON.stringify(b ?? "");

export function plan(changes: Change[], rows: Record<string, Row[]>): { steps: Step[]; missing: string[] } {
  const steps: Step[] = [];
  const missing: string[] = [];
  for (const c of changes) {
    const name = `${c.kind}: ${Object.values(c.find).map(([o]) => o).join(", ")}`;
    // Match on the old or the new name, so the script can be run again safely.
    const hits = (rows[c.kind] ?? []).filter((r) => Object.entries(c.find).every(([k, [o, n]]) => same(r[k], o) || same(r[k], n)));
    if (hits.length !== 1) { missing.push(`${name} (${hits.length} matches)`); continue; }
    const set: Record<string, unknown> = {};
    const kept: string[] = [];
    for (const [k, [o, n]] of Object.entries(c.set)) {
      if (same(hits[0][k], n)) continue;
      if (same(hits[0][k], o)) set[k] = n;
      else kept.push(k);
    }
    if (Object.keys(set).length || kept.length) steps.push({ kind: c.kind, id: hits[0]._id, name, set, kept });
  }
  return { steps, missing };
}
