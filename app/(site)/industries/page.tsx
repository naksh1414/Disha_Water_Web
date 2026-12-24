// REVIEW COPY: drafted from existing site wording only; owner to confirm before publishing.
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Button from "@/components/Button";
import { slug } from "@/lib/content/slug";
import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import { Reveal } from "@/components/Reveal";
import { getIndustries } from "@/lib/content/store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "ETP for Pharma, Dairy, Textile & Sugar", alternates: { canonical: "/industries" },
  description: "Effluent and water treatment for pharma, dairy, dyeing and textile, and sugar units, designed from a water and effluent analysis.",
};

export default async function Industries() {
  const sectors = await getIndustries();
  return (
    <>
      <PageHero title="Effluent treatment by industry" subtitle="Effluent treatment plants for pharma, dairy, dyeing and textile, and sugar units, each designed around the process that creates the wastewater." />

      <section aria-label="Sectors" className="section">
        <nav aria-label="Jump to a sector" className="mb-10 flex flex-wrap justify-center gap-2">
          {sectors.map((s) => (
            <a key={s.id} href={`#${slug(s.title)}`} className="rounded-full border border-brand-600/30 bg-white/60 px-5 py-2 font-semibold text-brand-700 backdrop-blur-sm transition-colors hover:bg-brand-600 hover:text-white">{s.title}</a>
          ))}
        </nav>
        <ul className="grid gap-12 md:gap-16">
          {sectors.map((s, i) => (
            <li key={s.id} id={slug(s.title)} className="scroll-mt-28">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <Reveal direction={i % 2 ? "right" : "left"} className={i % 2 ? "lg:order-2" : ""}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-brand-100">
                    {s.image && <div data-parallax="0.1" suppressHydrationWarning className="absolute inset-x-0 -inset-y-[12%]"><Image src={s.image} alt={`${s.title} industry water treatment`} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" /></div>}
                  </div>
                </Reveal>
                <Reveal direction={i % 2 ? "left" : "right"} delay={0.08}>
                  <p className="font-heading text-6xl font-extrabold leading-none text-brand-200 tabular-nums" aria-hidden>{String(i + 1).padStart(2, "0")}</p>
                  <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] md:text-4xl">{s.title}</h2>
                  <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-slate-600 md:text-lg">{s.text}</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button href={`/quote?solution=${encodeURIComponent(`${s.title} industry treatment plant`)}`} size="lg" icon={ArrowRight} iconPosition="right">Get a quotation</Button>
                    <Button href="/solutions" size="lg" variant="outline" className="!border-brand-600 !text-brand-600 hover:!bg-brand-50">View solutions</Button>
                  </div>
                </Reveal>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <CtaPanel />
    </>
  );
}
