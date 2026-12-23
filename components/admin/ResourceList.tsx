import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type Row = { id: string; title: string; subtitle?: string; image?: string; published: boolean };

export default function ResourceList({ rows, basePath, empty, thumbs = true }: { rows: Row[]; basePath: string; empty: string; thumbs?: boolean }) {
  if (rows.length === 0) return <p className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">{empty}</p>;
  const shown = rows.filter((r) => r.published).length;
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <p className="border-b border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">{rows.length} {rows.length === 1 ? "item" : "items"} · {shown} shown on the website</p>
      <ul className="divide-y divide-slate-100">
        {rows.map((r) => (
          <li key={r.id}>
            <Link href={`${basePath}/${r.id}`} className="group flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-brand-50/50">
              {thumbs && (
                <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-md bg-slate-100 text-[10px] text-slate-400">
                  {r.image ? <img src={r.image} alt="" className="size-full object-cover" /> : "No photo"}
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-ink">{r.title}</span>
                {r.subtitle && <span className="block truncate text-sm text-slate-500">{r.subtitle}</span>}
              </span>
              <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${r.published ? "bg-brand-50 text-brand-700" : "bg-slate-100 text-slate-500"}`}>
                <span aria-hidden className={`size-1.5 rounded-full ${r.published ? "bg-brand-600" : "bg-slate-400"}`} />{r.published ? "Shown" : "Hidden"}
              </span>
              <ChevronRight aria-hidden className="size-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-600" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
