// REVIEW COPY: drafted from existing site wording only; owner to confirm before publishing.
import type { Metadata } from "next";
import Image from "next/image";
import { Droplets, Leaf, Lightbulb, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import IndiaMap from "@/components/IndiaMap";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Engineering for Nature", description: "Innovation and sustainability: cleaner water, better engineering and a lighter footprint." };

const innovations = [
  { title: "Compact and modular designs", text: "Plants sized to fit your site, built in units that are quick to install and easy to extend." },
  { title: "Membrane and advanced filtration", text: "Modern membrane systems for finer treatment and more water ready to reuse." },
  { title: "Monitoring and simple automation", text: "Controls that reduce day-to-day effort and help keep the plant running steadily." },
  { title: "Lessons from past projects", text: "What we learn on each site goes back into how we design, build and maintain the next one." },
];

const pillars = [
  { title: "Treat at the source", text: "Every plant we build exists to return cleaner water to the environment, so wastewater is treated where it is made." },
  { title: "Reuse treated water", text: "Treated water can serve gardens, cooling and cleaning instead of fresh supply. We help clients plan reuse into their design." },
  { title: "Built to last", text: "We choose long-lasting equipment and design for easy upkeep, with low energy use in mind." },
  { title: "Compliance first", text: "We support clients in meeting environmental norms, designing for compliance before anything else." },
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
      <PageHero title="Engineering for Nature" subtitle="Innovation and sustainability: better engineering for cleaner water and a lighter footprint." />

      <section aria-labelledby="approach-heading" className="section">
        <div className="grid gap-10 rounded-xl bg-band p-8 text-white md:p-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal direction="left" className="lg:self-start">
            <Leaf aria-hidden className="size-12 text-sun" strokeWidth={1.5} />
            <p className="mt-6 text-sm font-bold tracking-wide uppercase text-sun">Our approach</p>
            <h2 id="approach-heading" className="mt-2 text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Every plant returns cleaner water to nature</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/80">We design for compliance first, then for low energy use and easy upkeep.</p>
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
              <div data-parallax="0.1" className="absolute inset-x-0 -inset-y-[12%]"><Image src="/images/membrane.webp" alt="Membrane filtration skid inside a treatment plant" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" /></div>
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-bold text-brand-800"><Lightbulb aria-hidden className="size-4" />Engineering that keeps improving</p>
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <p className="inline-flex items-center gap-2 text-sm font-bold tracking-wide uppercase text-brand-600"><span aria-hidden className="h-0.5 w-8 bg-brand-600" />Innovation</p>
            <h2 id="innovation-heading" className="mt-3 text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Plants that use less energy and need less attention</h2>
            <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-slate-600">We keep improving how our plants are designed, built and maintained, through careful engineering and steady improvement.</p>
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
            <h2 id="map-heading" className="mt-3 text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Cleaner water where we have worked</h2>
            <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-slate-600">From our base in Noida, our plants treat sewage and wastewater for municipal bodies, institutions and industry across northern India.</p>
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

      <CtaPanel title="Let's keep nature clean, together" text="Talk to our team about water and wastewater treatment for your site." quoteLabel="Plan a greener plant" />
    </>
  );
}
