import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SolutionIcon from "./SolutionIcon";
import { slug } from "@/lib/content/slug";
import type { Solution } from "@/lib/content/schemas";

// Alternating green and blue accents keep the grid lively while green leads.
const accents = [
  { bar: "bg-brand-600", badge: "bg-brand-600 text-white", fallback: "bg-brand-100" },
  { bar: "bg-water-600", badge: "bg-water-600 text-white", fallback: "bg-water-100" },
  { bar: "bg-brand-500", badge: "bg-brand-700 text-white", fallback: "bg-brand-200" },
];

export default function SolutionCard({ s, index = 0 }: { s: Solution; index?: number }) {
  const a = accents[index % accents.length];
  return (
    <Link href={`/solutions/${slug(s.title)}`} className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-xl hover:shadow-ink/10">
      <span aria-hidden className={`absolute inset-x-0 top-0 z-10 h-1 ${a.bar}`} />
      <div className={`relative aspect-[16/10] overflow-hidden ${a.fallback}`}>
        {s.image ? (
          // plain img: admin uploads can come from any https host
          <img src={s.image} alt={s.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <SolutionIcon name={s.icon} className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 text-white/80" strokeWidth={1.25} />
        )}
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
      </div>
      <div className="relative flex flex-1 flex-col px-6 pb-6">
        <span aria-hidden className={`-mt-7 grid size-14 place-items-center rounded-lg shadow-md ring-4 ring-white ${a.badge}`}><SolutionIcon name={s.icon} className="size-7" strokeWidth={1.75} /></span>
        <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-balance">{s.title}</h3>
        <p className="mt-2 leading-relaxed text-slate-600">{s.short}</p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <p className="flex gap-1.5 text-[11px] font-bold tracking-wide uppercase text-brand-800">
            <span className="rounded-full bg-brand-50 px-2.5 py-1">Industrial</span><span className="rounded-full bg-water-50 px-2.5 py-1 text-water-800">Municipal</span>
          </p>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">Learn more<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></span>
        </div>
      </div>
    </Link>
  );
}
