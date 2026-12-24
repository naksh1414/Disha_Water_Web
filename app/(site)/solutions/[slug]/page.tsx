import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Building2, CheckCircle2, ChevronRight, Factory } from "lucide-react";
import CtaPanel from "@/components/CtaPanel";
import Button from "@/components/Button";
import SolutionCard from "@/components/SolutionCard";
import HtmlContent from "@/components/HtmlContent";
import { Reveal } from "@/components/Reveal";
import { getSolutions } from "@/lib/content/store";
import { slug as slugOf } from "@/lib/content/slug";
import JsonLd, { breadcrumbs } from "@/components/JsonLd";
import { SITE } from "@/lib/site";

const ABBR: Record<string, string> = { "sewage-treatment-plant": "STP", "effluent-treatment-plant": "ETP", "water-treatment-plant": "WTP", "reverse-osmosis-systems": "RO", "ultrafiltration-plant": "UF", "membrane-systems": "MBR" };
type Props = { params: Promise<{ slug: string }> };
export const dynamic = "force-dynamic";
const find = async (slug: string) => (await getSolutions()).find((s) => slugOf(s.title) === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await find((await params).slug);
  if (!s) return {};
  const abbr = ABBR[slugOf(s.title)];
  return { title: `${s.title}${abbr ? ` (${abbr})` : ""} in Noida`, description: `${s.short} Design, supply, installation and O&M from Noida.`, alternates: { canonical: `/solutions/${slugOf(s.title)}` } };
}

export default async function SolutionPage({ params }: Props) {
  const slug = (await params).slug;
  const all = await getSolutions();
  const s = all.find((x) => slugOf(x.title) === slug);
  if (!s) notFound();
  return (
    <>
      <JsonLd data={[
        breadcrumbs([["Solutions", "/solutions"], [s.title, `/solutions/${slug}`]]),
        { "@context": "https://schema.org", "@type": "Service", name: s.title, serviceType: s.title, description: s.short, url: `${SITE.url}/solutions/${slug}`, provider: { "@id": `${SITE.url}/#business` } },
      ]} />
      <section aria-label={s.title} className="section pt-6 md:pt-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-sm font-medium text-slate-600">
          <Link href="/solutions" className="hover:text-brand-700 hover:underline">Solutions</Link>
          <ChevronRight aria-hidden className="size-4" />
          <span aria-current="page" className="text-ink">{s.title}</span>
        </nav>
        <div className="relative flex min-h-[26rem] items-end overflow-hidden rounded-xl bg-[linear-gradient(135deg,#15572c,#1a6e36_55%,#195e7b)] text-white md:min-h-[32rem]">
          {s.image && (
            // plain img: admin uploads can come from any https host
            <div data-parallax="0.15" suppressHydrationWarning className="absolute inset-x-0 -inset-y-[20%]"><img src={s.image} alt="" className="size-full object-cover" /></div>
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/50 to-ink/10" />
          <div className="relative w-full p-7 md:p-12">
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.04] tracking-[-0.04em] text-balance sm:text-5xl md:text-6xl">{s.title}</h1>
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-white/90 md:text-xl">{s.short}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={`/quote?solution=${encodeURIComponent(s.title)}`} size="lg" variant="light">Get a quotation</Button>
              <Button href="/contact" size="lg" variant="glass">Talk to our team</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid">
          <Reveal>
            <div className="h-full rounded-xl border border-slate-200 bg-white/70 p-7 backdrop-blur-sm md:p-9">
              <p className="inline-flex items-center gap-2 text-sm font-bold tracking-wide uppercase text-brand-600"><span aria-hidden className="h-0.5 w-8 bg-brand-600" />Overview</p>
              <p className="mt-4 max-w-[62ch] text-xl leading-relaxed text-ink/85 md:text-2xl md:leading-relaxed">{s.intro}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="scales-heading" className="section">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="scales-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Where it is used</h2>
          <p className="mt-3 text-lg text-ink/75">Typical applications in industry and in public projects.</p>
        </Reveal>
        <div className="mt-8 grid gap-4 lg:grid-cols-2 lg:gap-5">
          {([["Industrial", Factory, s.industrial, "bg-brand-700", "text-brand-600"], ["Municipal", Building2, s.municipal, "bg-water-700", "text-water-600"]] as const).map(([title, Icon, points, head, tick], i) => (
            <Reveal key={title} direction={i ? "right" : "left"} className="h-full">
              <article className="h-full overflow-hidden rounded-xl border border-slate-200 bg-white/80 backdrop-blur-sm">
                <h3 className={`flex items-center gap-4 px-7 py-5 text-2xl font-bold text-white ${head}`}>
                  <span aria-hidden className="grid size-12 place-items-center rounded-lg bg-white/15"><Icon className="size-6" strokeWidth={1.75} /></span>{title}
                </h3>
                <ul className="grid gap-4 p-7">
                  {points.map((p) => <li key={p} className="flex items-start gap-3 text-lg leading-snug"><CheckCircle2 aria-hidden className={`mt-0.5 size-6 shrink-0 ${tick}`} />{p}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="stages-heading" className="section">
        <div className="rounded-xl border border-slate-200 bg-white p-8 md:p-12">
          <h2 id="stages-heading" className="text-3xl font-bold tracking-[-0.03em] text-center">Typical treatment stages</h2>
          <p className="mt-2 text-center text-slate-600">The exact stages depend on your water analysis and site.</p>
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
        <section aria-label="More details" className="section">
          <div className="rounded-xl border border-slate-200 bg-white p-8 md:p-12">
            <HtmlContent html={s.details} className="text-lg" />
          </div>
        </section>
      )}

      <section aria-labelledby="more-heading" className="section">
        <h2 id="more-heading" className="text-3xl font-bold tracking-[-0.03em] text-center">Other solutions</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {all.filter((x) => x.id !== s.id).slice(0, 6).map((x, i) => (
            <li key={x.id}><Reveal delay={(i % 3) * 0.06} className="h-full"><SolutionCard s={x} index={i} /></Reveal></li>
          ))}
        </ul>
        <div className="mt-8 flex justify-center"><Button href="/solutions" variant="outline" size="lg">All solutions</Button></div>
      </section>

      <CtaPanel title={`${s.title}: discuss your project`} text="Share the capacity, location and water analysis so that we can prepare a proposal." quoteHref={`/quote?solution=${encodeURIComponent(s.title)}`} quoteLabel="Get a quotation" />
    </>
  );
}
