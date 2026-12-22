import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";

export const inputCls = "w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] outline-none transition-colors placeholder:text-slate-400 hover:border-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20";

export function PageTitle({ title, text, action, crumb }: { title: string; text?: string; action?: { href: string; label: string }; crumb?: { href: string; label: string } }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {crumb && (
          <nav aria-label="Breadcrumb" className="mb-1.5 flex items-center gap-1 text-sm text-slate-500">
            <Link href={crumb.href} className="hover:text-brand-700">{crumb.label}</Link><ChevronRight className="size-3.5" aria-hidden /><span className="text-slate-700">{title}</span>
          </nav>
        )}
        <h1 className="text-2xl font-bold tracking-tight text-ink md:text-[1.7rem]">{title}</h1>
        {text && <p className="mt-1 max-w-[62ch] text-[15px] text-slate-500">{text}</p>}
      </div>
      {action && <Link href={action.href} className="inline-flex h-10 items-center gap-2 rounded-md bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"><Plus className="size-4" aria-hidden />{action.label}</Link>}
    </div>
  );
}

export const Panel = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:p-6 ${className}`}>{children}</div>
);
