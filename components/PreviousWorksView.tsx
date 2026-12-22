"use client";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { CheckCircle2, Clock, Droplets, MapPin, Quote, Users } from "lucide-react";
import Pagination from "@/components/Pagination";
import CountUp from "@/components/CountUp";
import PageHero from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import CtaPanel from "@/components/CtaPanel";
import type { Project, SettingsInput, Testimonial } from "@/lib/content/schemas";

const PAGE_SIZE = 6;
const label = (c: string) => c.charAt(0).toUpperCase() + c.slice(1);

export default function PreviousWorksView({ projects, stats, testimonials }: { projects: Project[]; stats: SettingsInput["worksStats"]; testimonials: Testimonial[] }) {
  const [active, setActive] = useState("all");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLUListElement>(null);
  const categories = useMemo(() => ["all", ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const shown = filtered.slice((Math.min(page, pages) - 1) * PAGE_SIZE, Math.min(page, pages) * PAGE_SIZE);
  const goTo = (n: number) => { setPage(n); top.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };

  return (
    <>
      <PageHero center title="Previous Works" subtitle="Explore our portfolio of successful water treatment projects across municipal, industrial, commercial, and residential sectors." />

      <section aria-label="Track record" className="section">
        <dl className="grid grid-cols-2 gap-y-6 border-y border-brand-600/20 py-8 sm:grid-cols-4 sm:divide-x sm:divide-brand-600/20">
          {stats.map((s) => (
            <div key={s.label} className="px-4 text-center">
              <dd className="text-3xl font-extrabold tracking-[-0.03em] text-brand-700 tabular-nums sm:text-4xl"><CountUp value={s.number} /></dd>
              <dt className="mt-1 text-sm font-semibold uppercase tracking-wide text-slate-600">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section aria-label="Projects" className="section pt-0 md:pt-0">
        <ul className="flex flex-wrap justify-center gap-2" aria-label="Filter projects">
          {categories.map((c) => (
            <li key={c}>
              <button type="button" onClick={() => { setActive(c); setPage(1); }} aria-pressed={active === c}
                className={`rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${active === c ? "border-brand-600 bg-brand-600 text-white" : "border-brand-600/30 text-brand-700 hover:bg-brand-600 hover:text-white"}`}>
                {c === "all" ? "All Projects" : label(c)}
              </button>
            </li>
          ))}
        </ul>

        {shown.length === 0 ? (
          <p className="mt-10 rounded-xl border border-slate-200 bg-white/80 p-8 text-slate-600">No projects to show yet.</p>
        ) : (
          <ul ref={top} className="mt-10 scroll-mt-28 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {shown.map((p, i) => (
              <li key={p.id}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white/80 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-ink/10">
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-100 to-water-100">
                    {p.image && <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" />}
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold tracking-wide text-brand-800 uppercase">{label(p.category)}</span>
                    <span className={`absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white ${p.status === "Completed" ? "bg-brand-600" : "bg-water-600"}`}>
                      {p.status === "Completed" ? <CheckCircle2 className="size-3.5" aria-hidden /> : <Clock className="size-3.5" aria-hidden />}{p.status}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold tracking-[-0.01em] text-balance">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate-600 line-clamp-3">{p.description}</p>
                    {(p.client || p.location || p.capacity) && (
                      <ul className="mt-4 space-y-2 rounded-lg bg-brand-50/70 p-4 text-sm font-medium text-slate-700">
                        {p.client && <li className="flex items-start gap-2.5"><Users className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />{p.client}</li>}
                        {p.location && <li className="flex items-start gap-2.5"><MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />{p.location}</li>}
                        {p.capacity && <li className="flex items-start gap-2.5"><Droplets className="mt-0.5 size-4 shrink-0 text-water-600" aria-hidden />{p.capacity}</li>}
                      </ul>
                    )}
                    {p.features.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {p.features.slice(0, 4).map((f) => <li key={f} className="rounded-full bg-water-50 px-2.5 py-1 text-xs font-semibold text-water-800">{f}</li>)}
                        {p.features.length > 4 && <li className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">+{p.features.length - 4} more</li>}
                      </ul>
                    )}
                  </div>
                </article>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
        <Pagination page={Math.min(page, pages)} pages={pages} onPage={goTo} />
      </section>

      {testimonials.length > 0 && (
        <section aria-labelledby="say-h" className="section">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 id="say-h" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">What Our Clients Say</h2>
            <p className="mt-3 text-lg text-ink/75">Hear from clients who have experienced the quality of our water treatment solutions.</p>
          </Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {testimonials.map((t, i) => (
              <li key={t.id}>
                <Reveal delay={i * 0.08} className="h-full">
                  <figure className="flex h-full flex-col rounded-xl border border-slate-200 bg-white/80 p-7 backdrop-blur-sm">
                    <Quote aria-hidden className={`size-9 ${i % 2 ? "text-water-600" : "text-brand-600"}`} strokeWidth={1.5} />
                    <blockquote className="mt-4 flex-1 leading-relaxed text-slate-700">{t.quote}</blockquote>
                    <figcaption className="mt-5 border-t border-slate-200 pt-4"><span className="block font-bold">{t.name}</span>{t.role && <span className="text-sm text-slate-500">{t.role}</span>}</figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaPanel />
    </>
  );
}
