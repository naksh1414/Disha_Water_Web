import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SolutionIcon from "./SolutionIcon";
import { slug } from "@/lib/content/slug";
import type { Solution } from "@/lib/content/schemas";

// Alternating green and blue accents keep the grid lively while green leads.
const accents = [
  { icon: "text-brand-700", btn: "group-hover:bg-brand-600", fallback: "bg-brand-600" },
  { icon: "text-water-700", btn: "group-hover:bg-water-600", fallback: "bg-water-600" },
  { icon: "text-brand-700", btn: "group-hover:bg-brand-600", fallback: "bg-brand-700" },
];

export default function SolutionCard({ s, index = 0 }: { s: Solution; index?: number }) {
  const a = accents[index % accents.length];
  return (
    <Link href={`/solutions/${slug(s.title)}`} className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-ink/10">
      <div className={`relative aspect-[4/3] overflow-hidden ${a.fallback}`}>
        {s.image ? (
          // plain img: admin uploads can come from any https host
          <img src={s.image} alt={s.title} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" />
        ) : (
          <SolutionIcon name={s.icon} className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 text-white/80" strokeWidth={1.25} />
        )}
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/10" />
        <span aria-hidden className={`absolute left-4 top-4 grid size-12 place-items-center rounded-lg bg-white/95 shadow-md ${a.icon}`}><SolutionIcon name={s.icon} className="size-6" strokeWidth={1.75} /></span>
        <p className="absolute inset-x-4 bottom-4 flex flex-wrap gap-1.5 text-[11px] font-bold tracking-wide uppercase">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-brand-800">Industrial</span>
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-water-800">Municipal</span>
        </p>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-bold tracking-[-0.02em] text-balance">{s.title}</h3>
        <p className="mt-2 leading-relaxed text-slate-600 line-clamp-3">{s.short}</p>
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="font-semibold text-brand-700">Learn more</span>
          <span aria-hidden className={`grid size-10 place-items-center rounded-full bg-brand-50 text-brand-700 transition-colors group-hover:text-white ${a.btn}`}><ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" /></span>
        </div>
      </div>
    </Link>
  );
}
