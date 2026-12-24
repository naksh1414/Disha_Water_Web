import type { Metadata } from "next";
import { Building2, Factory, Home } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import Button from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import Pagination from "@/components/Pagination";
import SolutionCard from "@/components/SolutionCard";
import { getSolutions } from "@/lib/content/store";

export const dynamic = "force-dynamic";
const PAGE_SIZE = 6;

export const metadata: Metadata = {
  title: "STP, ETP, WTP, RO & MBR Plants", alternates: { canonical: "/solutions" },
  description: "Compare sewage (STP), effluent (ETP) and water treatment plants (WTP), reverse osmosis, ultrafiltration and MBR systems for public and industrial projects.",
};

export default async function Solutions({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const all = await getSolutions();
  const pages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Math.floor(Number((await searchParams).page)) || 1));
  const solutions = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return (
    <>
      <PageHero title="Water and WasteWater Treatment Plants" subtitle="STP, ETP and WTP plants sized in KLD or MLD, with RO, ultrafiltration and MBR systems for sites that need finer treatment." />

      <section aria-labelledby="sol-heading" className="section">
        <h2 id="sol-heading" className="sr-only">Our solutions</h2>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {solutions.map((s, i) => (
            <li key={s.id}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <SolutionCard s={s} index={i} />
              </Reveal>
            </li>
          ))}
        </ul>
        <Pagination page={page} pages={pages} basePath="/solutions" />
      </section>

      <section aria-labelledby="scale-heading" className="section">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="scale-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Planned around who will use it</h2>
          <p className="mt-3 text-lg text-ink/75">A municipal sewage plant and a factory effluent plant share the same science. Their loads, approvals and operation are different, and the design has to reflect that.</p>
        </Reveal>
        <div className="mt-8 grid gap-4 lg:grid-cols-3 lg:gap-5">
          <Reveal direction="left" className="h-full">
            <article className="h-full rounded-xl bg-band p-8 text-white md:p-10">
              <Factory aria-hidden className="size-10" strokeWidth={1.5} />
              <h3 className="mt-5 text-2xl font-bold">Industrial</h3>
              <ul className="mt-4 grid gap-2 text-white/90"><li>Designed around your process and your effluent or raw water</li><li>Discharge limits and water reuse considered from the start</li><li>Upgrades and automation for existing plants</li></ul>
            </article>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <article className="h-full rounded-xl bg-water-700 p-8 text-white md:p-10">
              <Building2 aria-hidden className="size-10" strokeWidth={1.5} />
              <h3 className="mt-5 text-2xl font-bold">Municipal</h3>
              <ul className="mt-4 grid gap-2 text-white/90"><li>STPs, WTPs and water distribution for public bodies</li><li>Experience certificates available for tender review</li><li>Operation and maintenance contracts after commissioning</li></ul>
            </article>
          </Reveal>
          <Reveal direction="right" delay={0.16} className="h-full">
            <article className="h-full rounded-xl bg-lav p-8 md:p-10">
              <Home aria-hidden className="size-10 text-brand-700" strokeWidth={1.5} />
              <h3 className="mt-5 text-2xl font-bold">Institutions</h3>
              <ul className="mt-4 grid gap-2 text-ink/80"><li>Water treatment for schools, hospitals and offices</li><li>Water purifiers and water management systems</li><li>Maintenance support after installation</li></ul>
            </article>
          </Reveal>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/services" variant="outline" size="lg">See all services</Button>
          <Button href="/about#process" variant="outline" size="lg">Our process</Button>
        </div>
      </section>

      <CtaPanel title="Not sure which plant you need?" text="Send us your water or wastewater analysis and flow. We will suggest a suitable treatment process." />
    </>
  );
}
