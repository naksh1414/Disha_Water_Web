import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Droplets, Filter, Gauge, MapPin, PencilRuler, Quote, Wrench } from "lucide-react";
import WorkMap from "@/components/WorkMap";
import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import { Reveal } from "@/components/Reveal";
import { getSettings } from "@/lib/content/store";

export const dynamic = "force-dynamic";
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
  { state: "Uttar Pradesh", body: "UP Jal Nigam", places: "incl. Noida, Aligarh" },
  { state: "Uttarakhand", body: "Uttarakhand Peyjal Nigam", places: "incl. Dehradun" },
  { state: "Himachal Pradesh", body: "Jal Shakti Vibhag (formerly Irrigation & Public Health – IPH)", places: "incl. Shimla" },
  { state: "Delhi", body: "Municipal Corporation of Delhi (MCD)", places: "" },
  { state: "Madhya Pradesh", body: "", places: "incl. Bhopal" },
  { state: "Haryana", body: "", places: "incl. Hisar" },
  { state: "Assam", body: "", places: "" },
  { state: "Ladakh", body: "", places: "incl. Leh" },
];
const mapCities = ["Delhi", "Aligarh", "Bhopal", "Dehradun", "Shimla", "Leh"];

const noteIntro = [
  "When I started this journey in 2005 under the name Disha Enterprises, my vision was straightforward: to deliver honest, dependable, and technically sound water solutions that clients could truly rely on. Coming from a family with deep roots in water engineering, I had seen firsthand how critical reliable water infrastructure is—not just for industries, but for entire communities.",
  "Over the past two decades, we have grown steadily from small domestic and institutional RO systems into a full-scale water and wastewater engineering enterprise—Disha Water Treatments Private Limited. What sets us apart is not just the technology we deliver, but the long-term reliability and accountability we bring to every project. We do not simply hand over a plant; we build enduring partnerships backed by sound design consultancy, timely execution, and dedicated after-sales Operation & Maintenance (O&M) support.",
  "Today, our work spans across multiple states—building on our strong active presence with UP Jal Nigam (Uttar Pradesh), Uttarakhand Peyjal Nigam (Uttarakhand), Jal Shakti Vibhag (Himachal Pradesh), and the Municipal Corporation of Delhi (MCD), along with proven project deliveries in Haryana, Madhya Pradesh, and Assam.",
];

const milestones = [
  { title: "Municipal Sewage Treatment Plants (STPs)", where: "UP, Uttarakhand, Himachal Pradesh & Delhi", text: "Delivered and executed Sewage Treatment Plants (STPs) and water infrastructure works across key government departments, including UP Jal Nigam, Uttarakhand Peyjal Nigam, Jal Shakti Vibhag (Himachal Pradesh), and the Municipal Corporation of Delhi (MCD)." },
  { title: "Municipal Corporation, Hisar", where: "Haryana, 2013–14", text: "Executed a specialised Slaughterhouse Effluent Treatment Plant (ETP) built to handle high organic loads and meet strict environmental compliance norms." },
  { title: "Excel Foods Private Limited", where: "Assam, 2013", text: "Supplied and delivered a high-efficiency Food-Processing Effluent Treatment Plant (ETP), marking our expanding footprint in industrial wastewater treatment across India." },
  { title: "Bhopal Municipal Corporation / Nagar Nigam", where: "Madhya Pradesh", text: "Designed and completed a Slaughterhouse Effluent Treatment Plant (ETP) based on Extended Aeration Technology, specifically engineered to treat high BOD/COD wastewater (5,000–10,000 mg/L BOD), further strengthening our technical track record with urban local bodies." },
  { title: "Aligarh Municipal Corporation / Nagar Nigam", where: "Uttar Pradesh", text: "Provided complete technical design and consultancy for a Slaughterhouse Effluent Treatment Plant (ETP) tailored for continuous municipal operation and regulatory discharge standards." },
];


export default async function About() {
  const settings = await getSettings();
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
          <p className="text-justify [hyphens:auto] mt-3 text-lg text-ink/75">Disha Water Treatments Private Limited actively bids for and executes government, municipal, and public health water infrastructure projects across North and Central India, from Ladakh to Madhya Pradesh.</p>
        </Reveal>
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal direction="left"><WorkMap active={presence.map((p) => p.state)} cities={mapCities} /></Reveal>
          <Reveal direction="right" delay={0.08}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {presence.map((p) => (
                <li key={p.state} className="rounded-lg border border-slate-200 bg-white p-5">
                  <h3 className="flex items-center gap-2 text-lg font-bold tracking-[-0.01em]"><MapPin aria-hidden className="size-5 shrink-0 text-brand-600" strokeWidth={1.75} />{p.state}</h3>
                  {p.body && <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.body}</p>}
                  {p.places && <p className="mt-1 text-sm font-medium text-brand-700">{p.places}</p>}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="mx-auto mt-12 max-w-3xl text-center">
          <p className="text-justify [hyphens:auto] text-lg text-ink/75">At Disha Water Treatments Private Limited, we combine four generations of on-ground engineering wisdom with modern membrane and wastewater treatment technologies to build reliable, sustainable water solutions for communities and industries.</p>
          <Link href="/solutions" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-700 hover:underline">See our solutions<ArrowRight aria-hidden className="size-4" /></Link>
        </Reveal>
      </section>

      {/* Founder's note */}
      <section aria-labelledby="founder-heading" className="section">
        <div className="overflow-hidden rounded-xl bg-band text-white">
          <div className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div className="relative min-h-72 bg-brand-800 lg:min-h-full">
              {settings.founderPhoto ? (
                // plain img: admin uploads can come from any https host
                <img src={settings.founderPhoto} alt="Rahul Garg, Founder & Director" className="absolute inset-0 size-full object-cover" />
              ) : (
                <div className="absolute inset-0 grid place-items-center p-8"><Image src="/logo-droplet-v5.png" alt="" width={79} height={82} className="h-28 w-auto opacity-80 brightness-0 invert" /></div>
              )}
            </div>
            <div className="p-8 md:p-12">
              <Quote aria-hidden className="size-10 text-white/40" strokeWidth={1.5} />
              <h2 id="founder-heading" className="mt-3 text-3xl font-bold tracking-[-0.03em] md:text-4xl">Founder&rsquo;s Note</h2>
              <div className="mt-6 max-w-[64ch] space-y-4 text-lg leading-relaxed text-white/90">
                {noteIntro.map((t) => <p key={t.slice(0, 30)} className="text-justify [hyphens:auto]">{t}</p>)}
              </div>
            </div>
          </div>

          <div className="border-t border-white/15 p-8 md:p-12">
            <h3 className="text-2xl font-bold tracking-[-0.02em]">Some of the key municipal and industrial milestones that reflect our engineering capabilities</h3>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {milestones.map((m) => (
                <li key={m.title} className="rounded-lg border border-white/15 bg-white/10 p-6 last:odd:md:col-span-2">
                  <p className="text-sm font-bold tracking-wide uppercase text-white/70">{m.where}</p>
                  <h4 className="mt-1 text-xl font-bold tracking-[-0.01em]">{m.title}</h4>
                  <p className="mt-2 leading-relaxed text-white/85 text-justify [hyphens:auto]">{m.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 max-w-[80ch] space-y-4 text-lg leading-relaxed text-white/90">
              <p className="text-justify [hyphens:auto]">Along with these landmark municipal and institutional assignments, we have successfully served numerous private industries across food processing, manufacturing, and commercial sectors.</p>
              <p className="text-justify [hyphens:auto]">Today, with the strength of our experienced team and the fourth generation joining our leadership, our commitment remains unchanged: to engineer sustainable, compliant, and cost-effective STP, ETP, CETP, WTP, UF, and Industrial RO systems that stand the test of time.</p>
            </div>
            <div className="mt-8 border-t border-white/20 pt-5">
              <p className="font-heading text-xl font-bold">Rahul Garg</p>
              <p className="text-white/75">Founder &amp; Director, Disha Water Treatments Private Limited</p>
            </div>
          </div>
        </div>
      </section>

      <CtaPanel title="Looking for reliable STP, ETP, CETP, WTP, or Industrial RO solutions?" text="Contact our engineering team today for technical consultancy and project support." />
    </>
  );
}
