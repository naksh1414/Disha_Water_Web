import Link from "next/link";

export type Row = { id: string; title: string; subtitle?: string; image?: string; published: boolean };

export default function ResourceList({ rows, basePath, empty }: { rows: Row[]; basePath: string; empty: string }) {
  if (rows.length === 0) return <p className="rounded-3xl border border-slate-200 bg-white p-8 text-slate-600">{empty}</p>;
  return (
    <ul className="divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white">
      {rows.map((r) => (
        <li key={r.id}>
          <Link href={`${basePath}/${r.id}`} className="flex items-center gap-4 p-4 transition-colors hover:bg-slate-50 md:p-5">
            <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-slate-100 text-xs text-slate-400">
              {r.image ? <img src={r.image} alt="" className="size-full object-cover" /> : "No photo"}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold">{r.title}</span>
              {r.subtitle && <span className="block truncate text-sm text-slate-500">{r.subtitle}</span>}
            </span>
            <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${r.published ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-500"}`}>{r.published ? "Shown" : "Hidden"}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
