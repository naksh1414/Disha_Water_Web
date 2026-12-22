import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Server-rendered page links (?page=N), so it works without JavaScript and each page has its own URL.
// With onPage it renders buttons instead, for lists paged in the browser (e.g. filtered client lists).
export default function Pagination({ page, pages, basePath = "", onPage }: { page: number; pages: number; basePath?: string; onPage?: (n: number) => void }) {
  if (pages <= 1) return null;
  const href = (n: number) => (n === 1 ? basePath : `${basePath}?page=${n}`);
  // first, last, and two either side of the current page; gaps shown as an ellipsis
  const shown = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 2);
  const item = "grid h-11 min-w-11 place-items-center rounded-md border px-3 text-sm font-semibold";
  const off = `${item} border-slate-200 text-slate-300`;
  const on = `${item} border-slate-300 bg-white hover:border-brand-600 hover:text-brand-700`;
  const go = (n: number, label: string, children: React.ReactNode) => onPage
    ? <button type="button" onClick={() => onPage(n)} aria-label={label} className={on}>{children}</button>
    : <Link href={href(n)} aria-label={label} className={on}>{children}</Link>;
  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {page > 1 ? go(page - 1, "Previous page", <ChevronLeft className="size-4" aria-hidden />) : <span aria-hidden className={off}><ChevronLeft className="size-4" /></span>}
      {shown.map((n, i) => (
        <span key={n} className="contents">
          {i > 0 && n - shown[i - 1] > 1 && <span aria-hidden className="px-1 text-slate-400">…</span>}
          {n === page
            ? <span aria-current="page" className={`${item} border-brand-600 bg-brand-600 text-white`}>{n}</span>
            : go(n, `Page ${n}`, n)}
        </span>
      ))}
      {page < pages ? go(page + 1, "Next page", <ChevronRight className="size-4" aria-hidden />) : <span aria-hidden className={off}><ChevronRight className="size-4" /></span>}
    </nav>
  );
}
