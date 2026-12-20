"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { MapPin, Users, Droplets } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import CtaPanel from "@/components/CtaPanel";
import type { Project, SettingsInput, Testimonial } from "@/lib/content/schemas";

const label = (c: string) => c.charAt(0).toUpperCase() + c.slice(1);

export default function PreviousWorksView({ projects, stats, testimonials }: { projects: Project[]; stats: SettingsInput["worksStats"]; testimonials: Testimonial[] }) {
  const [active, setActive] = useState("all");
  const categories = useMemo(() => ["all", ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const shown = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <PageHero title="Previous Works" subtitle="Explore our portfolio of successful water treatment projects across municipal, industrial, commercial, and residential sectors." />

      <section aria-label="Track record" className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <dl className="grid grid-cols-2 gap-y-5 border-y border-slate-200 py-6 sm:grid-cols-4 sm:divide-x sm:divide-slate-200">
          {stats.map((s) => (
            <div key={s.label} className="px-4 text-center">
              <dd className="text-2xl font-bold tracking-[-0.02em] tabular-nums sm:text-3xl">{s.number}</dd>
              <dt className="mt-1 text-sm text-slate-600">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section aria-label="Projects" className="mx-auto max-w-6xl px-5 pb-8 md:pb-10">
        <ul className="flex flex-wrap gap-2" aria-label="Filter projects">
          {categories.map((c) => (
            <li key={c}>
              <button type="button" onClick={() => setActive(c)} aria-pressed={active === c}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${active === c ? "border-brand-600 bg-brand-600 text-white" : "border-slate-200 bg-white hover:border-brand-600 hover:text-brand-600"}`}>
                {c === "all" ? "All Projects" : label(c)}
              </button>
            </li>
          ))}
        </ul>

        {shown.length === 0 ? (
          <p className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 text-slate-600">No projects to show yet.</p>
        ) : (
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {shown.map((p, i) => (
              <li key={p.id}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white">
                  <div className="relative aspect-[16/10] bg-brand-50">
                    {p.image && <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3 text-xs font-semibold">
                      <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-700">{label(p.category)}</span>
                      <span className="text-slate-500">{p.status}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold tracking-[-0.01em]">{p.title}</h3>
                    <p className="mt-2 text-slate-600">{p.description}</p>
                    <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
                      {p.client && <li className="flex items-center gap-2"><Users className="size-4 shrink-0" aria-hidden />{p.client}</li>}
                      {p.location && <li className="flex items-center gap-2"><MapPin className="size-4 shrink-0" aria-hidden />{p.location}</li>}
                      {p.capacity && <li className="flex items-center gap-2"><Droplets className="size-4 shrink-0" aria-hidden />{p.capacity}</li>}
                    </ul>
                    {p.features.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {p.features.map((f) => <li key={f} className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-700">{f}</li>)}
                      </ul>
                    )}
                  </div>
                </article>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </section>

      {testimonials.length > 0 && (
        <section aria-labelledby="say-h" className="mx-auto max-w-6xl px-5 py-8 md:py-10">
          <h2 id="say-h" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">What Our Clients Say</h2>
          <p className="mt-3 max-w-[52ch] text-lg text-ink/75">Don&apos;t just take our word for it - hear from satisfied clients who have experienced the quality of our water treatment solutions.</p>
          <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {testimonials.map((t) => (
              <li key={t.id} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6">
                <p className="flex-1 leading-relaxed text-slate-700">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-5 border-t border-slate-200 pt-4 font-semibold">{t.name}</p>
                {t.role && <p className="text-sm text-slate-500">{t.role}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaPanel />
    </>
  );
}
