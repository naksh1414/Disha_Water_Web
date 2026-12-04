import Link from "next/link";
import { Plus } from "lucide-react";

export const inputCls = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20";

export function PageTitle({ title, text, action }: { title: string; text?: string; action?: { href: string; label: string } }) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
        {text && <p className="mt-1 max-w-[60ch] text-slate-600">{text}</p>}
      </div>
      {action && <Link href={action.href} className="inline-flex h-11 items-center gap-2 rounded-md bg-brand-600 px-5 text-sm font-semibold text-white hover:bg-ink"><Plus className="size-4" aria-hidden />{action.label}</Link>}
    </div>
  );
}

export const Panel = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-3xl border border-slate-200 bg-white p-6 md:p-8 ${className}`}>{children}</div>
);
