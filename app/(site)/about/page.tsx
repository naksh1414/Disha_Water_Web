import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Droplets, Filter, Gauge, MapPin, PencilRuler, Wrench } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: { absolute: "About Us | Disha Water Treatments Pvt. Ltd. – STP, ETP, CETP, WTP & Industrial RO Experts" },
  alternates: { canonical: "/about" },
  description: "Backed by four generations of water engineering expertise, Disha Water Treatments Pvt. Ltd. specialises in municipal STPs, ETPs, CETPs, WTPs, industrial RO, UF systems, design consultancy, and O&M services across UP, Uttarakhand, Himachal Pradesh, and Delhi.",
};

const generations = [
  { label: "First generation", title: "Borewells and pumping", text: "Laid the foundation in borewells, boring works, and pumping machinery." },
  { label: "Second generation", title: "Irrigation and public water infrastructure", text: "Expanded into large-scale irrigation systems, pumping stations, and public water infrastructure, executing key projects with UP Irrigation and the Noida Authority, including Underground Reservoirs (UGRs), Clear Water Reservoirs (CGRs), and water supply distribution networks." },
  { label: "Third generation", title: "Disha Enterprises, 2005", text: "Formalised the business as Disha Enterprises in 2005, starting with domestic and institutional RO systems. By 2012, building on extensive family experience in waterways and pumping, the company scaled into comprehensive water treatment, design consultancy, and large-scale execution. Today, the company is led by Director Rahul Garg and his brother." },
  { label: "Fourth generation", title: "The next phase of growth", text: "Bringing modern management, technical agility, and a forward-looking vision, Dhruv Garg and Garvit Garg have joined the leadership team to drive the company's next phase of growth." },
];

const products = [
  { icon: Droplets, title: "Wastewater & Water Treatment Plants (STP, ETP, CETP & WTP)", text: "Engineered for high efficiency, durability, and environmental regulatory compliance, we deliver turnkey municipal and institutional Sewage Treatment Plants (STPs), Effluent Treatment Plants (ETPs), Common Effluent Treatment Plants (CETPs), and Water Treatment Plants (WTPs)." },
  { icon: Filter, title: "Industrial RO, Ultrafiltration (UF) & Membrane Systems", text: "We manufacture and install custom-designed Industrial Reverse Osmosis (RO) Plants, Ultrafiltration (UF) Systems, and advanced Membrane-based Water Treatment Systems tailored for commercial, municipal, and industrial process water applications." },
  { icon: Gauge, title: "Pumping Machinery & Water Supply Infrastructure", text: "Leveraging decades of hydraulic experience, we execute complete pumping station setups featuring Centrifugal pumps, Vertical Turbine (VT) pumps, integrated water supply schemes, and city-wide water distribution networks." },
];

const lifecycle = [
  { icon: PencilRuler, title: "Water & Wastewater Design Consultancy", text: "Technical feasibility studies, process engineering, hydraulic design, and detailed engineering consultancy for UGRs, CGRs, pumping stations, STPs, ETPs, CETPs, WTPs, and Ultrafiltration (UF) systems." },
  { icon: Wrench, title: "O&M and After-Sales Support", text: "Comprehensive Operation & Maintenance (O&M), preventive servicing, and dedicated after-sales support for all STPs, ETPs, CETPs, WTPs, UF plants, and industrial RO systems to ensure uninterrupted long-term performance." },
];

const presence = [
  { state: "Uttar Pradesh", body: "UP Jal Nigam" },
  { state: "Uttarakhand", body: "Uttarakhand Peyjal Nigam" },
  { state: "Himachal Pradesh", body: "Jal Shakti Vibhag (formerly Irrigation & Public Health – IPH)" },
  { state: "Delhi", body: "Municipal Corporation of Delhi (MCD)" },
];

export default function About() {
  return (
    <>
      <PageHero title="About Disha Water Treatments Private Limited" subtitle="Four generations of water and wastewater engineering." />

      {/* Intro + legacy */}
      <section aria-labelledby="story-heading" className="section">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold tracking-wide uppercase text-brand-600">Who we are</p>
          <h2 id="story-heading" className="mt-2 text-3xl font-bold tracking-[-0.03em] md:text-4xl">Four Generations of Water &amp; Wastewater Engineering</h2>
          <p className="text-justify [hyphens:auto] mt-3 text-lg text-ink/75">Disha Water Treatments Private Limited is a leading water and wastewater engineering company carrying forward a proud, four-generation legacy in water infrastructure. Rooted in deep technical expertise and driven by continuous innovation, we deliver end-to-end municipal Sewage Treatment Plants (STPs), Effluent Treatment Plants (ETPs), Common Effluent Treatment Plants (CETPs), Water Treatment Plants (WTPs), and turnkey water supply solutions across government, industrial, and institutional sectors.</p>
        </Reveal>

        <Reveal className="mt-12">
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl sm:aspect-[21/9]">
            <div data-parallax="0.1" suppressHydrationWarning className="absolute inset-x-0 -inset-y-[12%]"><Image src="/STP.jpeg" alt="Blue pressure filters, pumps and pipework at a treatment plant" fill sizes="(min-width: 1152px) 1100px, 100vw" className="object-cover" /></div>
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
              <h3 className="max-w-[28ch] text-2xl font-bold tracking-[-0.02em] text-balance md:text-4xl">Our Legacy: From Borewells to Modern Wastewater Treatment</h3>
              <p className="text-justify [hyphens:auto] mt-2 hidden max-w-[62ch] text-white/85 sm:block">What began decades ago as a family commitment to water infrastructure has evolved into a full-service water and wastewater treatment enterprise serving India's growing municipal and industrial needs.</p>
            </div>
          </div>
        </Reveal>

        <ol className="mt-5 grid gap-4 md:grid-cols-2 lg:gap-5">
          {generations.map((g, i) => (
            <li key={g.label}>
              <Reveal delay={(i % 2) * 0.06} className="h-full">
                <div className="relative h-full overflow-hidden rounded-xl border border-slate-200 bg-white p-7 md:p-8">
                  <span aria-hidden className="pointer-events-none absolute right-5 top-2 font-heading text-7xl font-extrabold leading-none text-brand-100">{String(i + 1).padStart(2, "0")}</span>
                  <p className="relative text-sm font-bold tracking-wide uppercase text-brand-600">{g.label}</p>
                  <h4 className="relative mt-1 text-xl font-bold tracking-[-0.01em]">{g.title}</h4>
                  <p className="text-justify [hyphens:auto] relative mt-3 leading-relaxed text-slate-600">{g.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Products */}
      <section aria-labelledby="products-heading" className="section">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold tracking-wide uppercase text-brand-600">What we build</p>
          <h2 id="products-heading" className="mt-2 text-3xl font-bold tracking-[-0.03em] md:text-4xl">Our Core Products &amp; Water Treatment Solutions</h2>
          <p className="text-justify [hyphens:auto] mt-3 text-lg text-ink/75">We specialise in the engineering, supply, installation, and commissioning of high-efficiency treatment and pumping systems, with a strong focus on Municipal Sewage Treatment Plants (STPs).</p>
        </Reveal>
        <ul className="mt-10 grid gap-4 lg:grid-cols-3 lg:gap-5">
          {products.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white/80 p-7 backdrop-blur-sm">
                  <span aria-hidden className={`grid size-14 place-items-center rounded-lg text-white shadow-md ${i % 2 ? "bg-water-600" : "bg-brand-600"}`}><p.icon className="size-7" strokeWidth={1.75} /></span>
                  <h3 className="mt-5 text-xl font-bold tracking-[-0.01em] text-balance">{p.title}</h3>
                  <p className="text-justify [hyphens:auto] mt-3 leading-relaxed text-slate-600">{p.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Design, consultancy, O&M */}
      <section aria-labelledby="lifecycle-heading" className="section">
        <div className="rounded-xl bg-lav p-8 md:p-12">
          <h2 id="lifecycle-heading" className="text-center text-3xl font-bold tracking-[-0.03em] md:text-4xl">Designing, Consultancy &amp; After-Sales O&amp;M Services</h2>
          <p className="text-justify [hyphens:auto] mx-auto mt-3 max-w-[60ch] text-center text-lg text-ink/75">Beyond turnkey project execution, Disha Water Treatments Private Limited supports clients throughout the complete asset lifecycle.</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {lifecycle.map((l, i) => (
              <li key={l.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="flex h-full gap-5 rounded-lg border border-slate-200 bg-white p-6">
                    <span aria-hidden className={`grid size-14 shrink-0 place-items-center rounded-lg ${i % 2 ? "bg-water-100 text-water-700" : "bg-brand-100 text-brand-700"}`}><l.icon className="size-7" strokeWidth={1.75} /></span>
                    <div><h3 className="text-xl font-bold tracking-[-0.01em]">{l.title}</h3><p className="text-justify [hyphens:auto] mt-1.5 leading-relaxed text-slate-600">{l.text}</p></div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Presence */}
      <section aria-labelledby="presence-heading" className="section">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold tracking-wide uppercase text-brand-600">Where we work</p>
          <h2 id="presence-heading" className="mt-2 text-3xl font-bold tracking-[-0.03em] md:text-4xl">Our Presence Across North India</h2>
          <p className="text-justify [hyphens:auto] mt-3 text-lg text-ink/75">Disha Water Treatments Private Limited actively bids for and executes government, municipal, and public health water infrastructure projects across four key states and departments.</p>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {presence.map((p, i) => (
            <li key={p.state}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="h-full rounded-lg border border-slate-200 bg-white p-6">
                  <MapPin aria-hidden className="size-6 text-brand-600" strokeWidth={1.75} />
                  <h3 className="mt-3 text-xl font-bold tracking-[-0.01em]">{p.state}</h3>
                  <p className="text-justify [hyphens:auto] mt-1.5 leading-relaxed text-slate-600">{p.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mx-auto mt-12 max-w-3xl text-center">
          <p className="text-justify [hyphens:auto] text-lg text-ink/75">At Disha Water Treatments Private Limited, we combine four generations of on-ground engineering wisdom with modern membrane and wastewater treatment technologies to build reliable, sustainable water solutions for communities and industries.</p>
          <Link href="/solutions" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-700 hover:underline">See our solutions<ArrowRight aria-hidden className="size-4" /></Link>
        </Reveal>
      </section>

      <CtaPanel title="Looking for reliable STP, ETP, CETP, WTP, or Industrial RO solutions?" text="Contact our engineering team today for technical consultancy and project support." quoteHref="/contact" quoteLabel="Contact Us" />
    </>
  );
}
