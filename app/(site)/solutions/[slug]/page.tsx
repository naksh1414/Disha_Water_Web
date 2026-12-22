import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Building2, Factory } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import Button from "@/components/Button";
import SolutionCard from "@/components/SolutionCard";
import HtmlContent from "@/components/HtmlContent";
import { Reveal } from "@/components/Reveal";
import { getSolutions } from "@/lib/content/store";
import { slug as slugOf } from "@/lib/content/slug";

type Props = { params: Promise<{ slug: string }> };
export const dynamic = "force-dynamic";
const find = async (slug: string) => (await getSolutions()).find((s) => slugOf(s.title) === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await find((await params).slug);
  return s ? { title: s.title, description: s.short } : {};
}

export default async function SolutionPage({ params }: Props) {
  const slug = (await params).slug;
  const all = await getSolutions();
  const s = all.find((x) => slugOf(x.title) === slug);
  if (!s) notFound();
  return (
    <>
      <PageHero title={s.title} subtitle={s.short} />

      <section className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        {s.image && (
          <Reveal>
            <div className="mb-8 aspect-[21/9] overflow-hidden rounded-xl bg-slate-100">
              {/* plain img: admin uploads can come from any https host */}
              <img src={s.image} alt={s.title} className="size-full object-cover" />
            </div>
          </Reveal>
        )}
        <Reveal><p className="max-w-[70ch] text-lg leading-relaxed text-slate-700">{s.intro}</p></Reveal>
        <div className="mt-8 grid gap-4 lg:grid-cols-2 lg:gap-5">
          {([["Industrial", Factory, s.industrial, "bg-[#dcf0e1]"], ["Municipal", Building2, s.municipal, "bg-[#d3e9f2]"]] as const).map(([title, Icon, points, tone], i) => (
            <Reveal key={title} delay={i * 0.08} className="h-full">
              <article className={`h-full rounded-xl p-8 ${tone}`}>
                <h2 className="flex items-center gap-3 text-2xl font-bold"><Icon aria-hidden className="size-7 text-brand-700" />{title}</h2>
                <ul className="mt-4 grid gap-3">{points.map((p) => <li key={p} className="rounded-lg bg-white/70 px-4 py-3 font-medium">{p}</li>)}</ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="stages-heading" className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <div className="rounded-xl border border-slate-200 bg-white p-8 md:p-12">
          <h2 id="stages-heading" className="text-3xl font-bold tracking-[-0.03em]">Typical treatment stages</h2>
          <p className="mt-2 text-slate-600">The exact stages depend on your water analysis and site.</p>
          <ol className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {s.stages.map((st, i) => (
              <li key={st} className="flex items-start gap-4 border-t border-slate-200 py-4">
                <span className="font-heading text-2xl font-extrabold leading-none text-brand-600 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-medium leading-snug">{st}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {(s.details ?? "").trim() && (
        <section aria-label="More details" className="mx-auto max-w-6xl px-5 py-8 md:py-10">
          <div className="rounded-xl border border-slate-200 bg-white p-8 md:p-12">
            <HtmlContent html={s.details} className="text-lg" />
          </div>
        </section>
      )}

      <section aria-labelledby="more-heading" className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <h2 id="more-heading" className="text-3xl font-bold tracking-[-0.03em]">Other solutions</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {all.filter((x) => x.id !== s.id).slice(0, 6).map((x, i) => (
            <li key={x.id}><Reveal delay={(i % 3) * 0.06} className="h-full"><SolutionCard s={x} index={i} /></Reveal></li>
          ))}
        </ul>
        <div className="mt-8 flex justify-center"><Button href="/solutions" variant="outline" size="lg">All solutions</Button></div>
      </section>

      <CtaPanel title={`Need a ${s.title.toLowerCase()}?`} text="Share your site details and we will propose a design and quote." />
    </>
  );
}
