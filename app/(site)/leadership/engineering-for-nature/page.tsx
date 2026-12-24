// REVIEW COPY: drafted from existing site wording only; owner to confirm before publishing.
import type { Metadata } from "next";
import Image from "next/image";
import { Droplets, Leaf, Lightbulb, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import IndiaMap from "@/components/IndiaMap";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Wastewater Reuse & Plant Design", alternates: { canonical: "/leadership/engineering-for-nature" }, description: "How we approach wastewater treatment, water reuse, automation and plant upkeep in the treatment plants we design." };

const innovations = [
  { title: "Compact and modular designs", text: "Where land is limited, we look at compact processes and layouts that leave room to expand." },
  { title: "Membrane and advanced filtration", text: "Membrane stages give finer treatment where water is to be reused." },
  { title: "Monitoring and simple automation", text: "PLC and SCADA controls help operators see problems early and keep the process steady." },
  { title: "Pilot plant studies", text: "Trials on the actual water or effluent show how a process will behave before it is built." },
];

const pillars = [
  { title: "Treat at the source", text: "Treating wastewater close to where it is produced keeps untreated discharge out of drains and rivers." },
  { title: "Reuse treated water", text: "Treated water can serve gardens, cooling and cleaning in place of fresh supply. We raise reuse at the design stage, when it is easiest to plan." },
  { title: "Built to last", text: "A plant protects the environment only while it is running. We plan for access, servicing and operator training." },
  { title: "Compliance first", text: "The discharge standard for the site sets the design. We also offer ISO 14000 and environmental management consultancy." },
];

// States and cities where we have delivered work (from the Previous Works list).
const REGIONS = [
  { state: "Uttar Pradesh", cities: ["Noida", "Meerut", "Aligarh", "Mahoba"] },
  { state: "Haryana", cities: ["Faridabad"] },
  { state: "Himachal Pradesh", cities: ["Dharamshala", "Hamirpur"] },
  { state: "Delhi", cities: [] as string[] },
];
const HIGHLIGHT = REGIONS.map((r) => r.state);
const PINS = REGIONS.flatMap((r) => r.cities);

export default function Sustainability() {
  return (
    <>
      <PageHero title="Engineering for Nature" subtitle="How we plan treatment plants for clean discharge, water reuse and simple upkeep." />

      <section aria-labelledby="approach-heading" className="section">
        <div className="grid gap-10 rounded-xl bg-band p-8 text-white md:p-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal direction="left" className="lg:self-start">
            <Leaf aria-hidden className="size-12 text-sun" strokeWidth={1.5} />
            <p className="mt-6 text-sm font-bold tracking-wide uppercase text-sun">Our approach</p>
            <h2 id="approach-heading" className="mt-2 text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Clean discharge begins with sound design</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/80">We start with the outlet standard, then work back through the process, equipment and layout.</p>
          </Reveal>
          <ol className="divide-y divide-white/15 border-y border-white/15">
            {pillars.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.07}>
                  <div className="grid grid-cols-[4.5rem_1fr] items-baseline gap-4 py-7 md:grid-cols-[6rem_1fr]">
                    <span aria-hidden className="font-heading text-5xl font-extrabold leading-none text-sun/70 tabular-nums md:text-6xl">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-2xl font-bold tracking-[-0.02em]">{p.title}</h3>
                      <p className="mt-2 max-w-[54ch] leading-relaxed text-white/75">{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="innovation-heading" className="section">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal direction="left">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
              <div data-parallax="0.1" suppressHydrationWarning className="absolute inset-x-0 -inset-y-[12%]"><Image src="/gallery/05.webp" alt="Pumps, valves and pipework beside a treatment tank" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" /></div>
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-bold text-brand-800"><Lightbulb aria-hidden className="size-4" />Built for daily operation</p>
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <p className="inline-flex items-center gap-2 text-sm font-bold tracking-wide uppercase text-brand-600"><span aria-hidden className="h-0.5 w-8 bg-brand-600" />Innovation</p>
            <h2 id="innovation-heading" className="mt-3 text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Plants that are practical to run</h2>
            <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-slate-600">Process selection, controls and layout all affect how a plant performs once the operators take over.</p>
            <dl className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {innovations.map((x, i) => (
                <div key={x.title} className={`border-l-4 pl-5 ${i % 2 ? "border-water-600" : "border-brand-600"}`}>
                  <dt className="text-lg font-bold leading-snug">{x.title}</dt>
                  <dd className="mt-1.5 leading-relaxed text-slate-600">{x.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="map-heading" className="section">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <Reveal direction="left">
            <p className="inline-flex items-center gap-2 text-sm font-bold tracking-wide uppercase text-brand-600"><span aria-hidden className="h-0.5 w-8 bg-brand-600" />Across India</p>
            <h2 id="map-heading" className="mt-3 text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Where we have worked</h2>
            <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-slate-600">From our office in Noida, we have worked for government departments, institutions and companies in northern India.</p>
            <ul className="mt-8 grid gap-3">
              {REGIONS.map((r) => (
                <li key={r.state} className="flex items-start gap-4 rounded-lg border border-brand-600/15 bg-white/60 p-4 backdrop-blur-sm">
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-md bg-brand-600 text-white"><MapPin className="size-5" /></span>
                  <span><span className="block font-bold">{r.state}</span>{r.cities.length > 0 && <span className="block text-sm text-slate-600">{r.cities.join(", ")}</span>}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-600"><Droplets aria-hidden className="size-4 text-water-600" />Larger pin: head office, Noida</p>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <div className="mx-auto max-w-lg"><IndiaMap highlight={HIGHLIGHT} pins={PINS} /></div>
          </Reveal>
        </div>
      </section>

      <CtaPanel title="Planning for discharge or reuse?" text="Tell us the outlet standard you need to meet, and we will discuss a suitable process." />
    </>
  );
}
