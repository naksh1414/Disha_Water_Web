import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Wrench, CheckCircle, Users, Layers, Zap, Shield, Waves, Droplets, Factory, Phone } from "lucide-react";
import Button from "@/components/Button";
import EnquiryForm from "@/components/EnquiryForm";
import CountUp from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site";
import PhotoGallery from "@/components/PhotoGallery";
import VideoSection from "@/components/VideoSection";
import { getGallery, getSettings } from "@/lib/content/store";
import { getAllVideos } from "@/lib/content/youtube";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: { absolute: "STP, ETP & WTP Contractor in Noida | Disha Water Treatments" }, alternates: { canonical: "/" },
  description: SITE.description,
};

const features = [
  { icon: Shield, title: "Full project scope", description: "Design, procurement, fabrication, construction, erection and commissioning." },
  { icon: Users, title: "Public sector experience", description: "STP projects for departments in Himachal Pradesh, with experience certificates on this site." },
  { icon: Layers, title: "Studies before design", description: "Audits, surveys, treatability tests and pilot plants where the process needs proof." },
  { icon: Zap, title: "Support after handover", description: "O&M contracts, operator training and 24/7 maintenance support." },
];

const services = [
  { icon: Factory, title: "Water and Effluent Treatment", description: "WTPs for drinking and process water, and ETPs designed around the effluent from your process.", tone: "bg-[#dcf0e1] hover:bg-[#c9e8d0]", mark: "text-band" },
  { icon: Waves, title: "Sewage Treatment Plants", description: "STPs for towns, institutions and campuses, from design and construction to operation and maintenance.", tone: "bg-[#d3e9f2] hover:bg-[#bfdfec]", mark: "text-aqua" },
  { icon: Droplets, title: "Purifiers and Water Systems", description: "Water purifiers and water management systems for institutions, offices and other facilities.", tone: "bg-[#bfdfec] hover:bg-[#a9d3e4]", mark: "text-water-800" },
];


const assurances = ["Design, supply and construction", "Lifetime support (terms and conditions apply)", "24/7 maintenance support"];

const tiles = [
  { icon: Factory, label: "Water and effluent plants", tone: "bg-band text-white", area: "col-start-1 row-start-1" },
  { icon: Waves, label: "Sewage treatment plants", tone: "bg-aqua text-white", area: "col-start-1 row-start-2" },
  { icon: Droplets, label: "Purifiers and filters", tone: "bg-sun text-ink", area: "col-start-2 row-span-2 row-start-1" },
];

const headline = "Engineering that gives back to nature.";
const wrap = "section";

export default async function Home() {
  const [settings, { videos }, gallery] = await Promise.all([getSettings(), getAllVideos(), getGallery()]);
  const stats = settings.homeStats;
  return (
    <>
      <section className="relative -mt-[76px] overflow-hidden bg-[linear-gradient(135deg,#15572c_0%,#1a6e36_55%,#195e7b_100%)] text-white">
        <div data-parallax="0.2" suppressHydrationWarning className="absolute inset-x-0 -inset-y-[30%]"><Image src="/images/stock/35627363.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-15 mix-blend-luminosity" /></div>
        <div aria-hidden className="absolute -right-24 -top-24 size-96 rounded-full bg-brand-400/25 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 -left-16 size-96 rounded-full bg-brand-200/20 blur-3xl" />
        <div className="relative mx-auto flex min-h-[min(100dvh,44rem)] max-w-5xl flex-col items-center justify-center px-5 pb-[70px] pt-[8.5rem] md:pt-[11.75rem] text-center md:pb-[88px]">
          <h1 className="text-[2.5rem] leading-[1.02] font-extrabold tracking-[-0.04em] text-balance sm:text-5xl md:text-6xl lg:text-7xl">
            {headline.split(" ").map((w, i) => (
              <span key={i}>
                <span className="anim-rise inline-block" style={{ "--d": `${120 + i * 70}ms` } as CSSProperties}>{w}</span>{" "}
              </span>
            ))}
          </h1>
          <p style={{ "--d": "600ms" } as CSSProperties} className="anim-rise mt-6 max-w-[52ch] text-lg leading-relaxed text-white/85">
            From clean drinking water to treated sewage and industrial effluent, we design, build and run treatment plants that help protect rivers, soil and the communities around them. Based in Noida, Delhi NCR.
          </p>
          <div style={{ "--d": "720ms" } as CSSProperties} className="anim-rise mt-9 flex flex-wrap justify-center gap-3">
            <Button href="/quote" size="lg" variant="light">Request a Quote</Button>
            <Button href="/previous-works" size="lg" variant="glass">View Our Work</Button>
          </div>
          <ul style={{ "--d": "850ms" } as CSSProperties} className="anim-rise mt-12 hidden w-full grid-cols-3 gap-3 sm:grid">
            {tiles.map((t) => (
              <li key={t.label} className="flex items-center justify-center gap-3 rounded-lg border border-white/20 bg-white/10 px-5 py-4 backdrop-blur">
                <t.icon aria-hidden className="size-6 shrink-0" strokeWidth={1.75} />
                <span className="font-semibold">{t.label}</span>
              </li>
            ))}
          </ul>
          <dl style={{ "--d": "1000ms" } as CSSProperties} className="anim-rise mt-14 grid w-full grid-cols-2 gap-y-8 border-t border-white/25 pt-10 md:grid-cols-4 md:divide-x md:divide-white/20">
            {stats.map((t) => (
              <div key={t.label} className="px-4 text-center">
                <dd className="text-4xl font-extrabold tracking-[-0.03em] tabular-nums md:text-5xl"><CountUp value={t.number} /></dd>
                <dt className="mt-2 text-sm font-semibold uppercase tracking-wide text-sun">{t.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="about-heading" className={`${wrap} mt-10`}>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
          <Reveal direction="left">
            <p className="inline-flex items-center gap-2 text-sm font-bold tracking-wide uppercase text-brand-600"><span aria-hidden className="h-0.5 w-8 bg-brand-600" />About Disha</p>
            <h2 id="about-heading" className="mt-3 text-3xl font-bold tracking-[-0.03em] text-balance md:text-5xl md:leading-[1.05]">Treatment plants, <span className="text-brand-600">engineered</span> for your site.</h2>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-slate-600 md:text-lg">Disha Water Treatments Pvt Ltd was founded in 2005 and is based in Noida, Uttar Pradesh. We take up sewage, effluent and water treatment projects from engineering and procurement to construction, commissioning and O&amp;M. Our clients include the Irrigation &amp; Public Health Department and Jal Shakti Division Baijnath in Himachal Pradesh.</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Wrench, title: "Made for your site", text: "Designed from your water analysis" },
                { icon: Users, title: "One project team", text: "Civil, mechanical and electrical", blue: true },
                { icon: Shield, title: "Ongoing support", text: "O&M and operator training" },
              ].map((f) => (
                <li key={f.title} className="flex items-center gap-4 rounded-lg border border-brand-600/15 bg-white/60 p-4 backdrop-blur-sm sm:block">
                  <span aria-hidden className={`grid size-10 shrink-0 place-items-center rounded-md text-white ${f.blue ? "bg-water-600" : "bg-brand-600"}`}><f.icon className="size-5" strokeWidth={1.75} /></span>
                  <div><p className="font-bold leading-snug sm:mt-3">{f.title}</p>
                  <p className="mt-1 text-sm leading-snug text-slate-600">{f.text}</p></div>
                </li>
              ))}
            </ul>
            <Button href="/about" size="lg" icon={ArrowRight} iconPosition="right" className="mt-9">Learn more about us</Button>
          </Reveal>

          <Reveal direction="right" delay={0.08}>
            <div className="relative mx-auto max-w-md pb-12 pr-10 lg:max-w-none">
              <div aria-hidden className="absolute -left-4 -top-4 size-2/3 rounded-xl border-2 border-brand-600/30" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                <div data-parallax="0.1" suppressHydrationWarning className="absolute inset-x-0 -inset-y-[12%]"><Image src="/gallery/11.webp" alt="Two blue pressure filter vessels at a treatment plant site" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" /></div>
              </div>
              <div data-parallax="-0.07" suppressHydrationWarning className="absolute bottom-0 right-0 w-1/2 overflow-hidden rounded-xl border-4 border-chalk shadow-xl shadow-ink/20">
                <div className="relative aspect-square">
                  <Image src="/gallery/03.webp" alt="Aeration tank with yellow air pipework" fill sizes="(min-width: 1024px) 20vw, 45vw" className="object-cover" />
                </div>
              </div>
              <div className="absolute left-5 top-5 rounded-lg bg-brand-600 px-5 py-3 text-white shadow-lg shadow-ink/20">
                <p className="text-3xl font-extrabold leading-none tracking-tight tabular-nums">{new Date().getFullYear() - 2005}+</p>
                <p className="mt-1 text-xs font-semibold text-white/85">years in water treatment</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="services-heading" className={wrap}>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="services-heading" className="text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">What we design and build</h2>
          <p className="mx-auto mt-3 max-w-[48ch] text-base text-ink/75 md:text-lg">New plants, upgrades to existing plants, and long-term operation and maintenance.</p>
        </Reveal>
        <ul className="grid gap-4 mt-12 md:grid-cols-3 md:gap-5">
          {services.map((a) => (
            <li key={a.title}>
              <Link href="/services" className={`group flex h-full min-h-52 flex-col rounded-xl p-7 transition-[background-color,transform] duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:min-h-72 ${a.tone}`}>
                <a.icon className={`size-14 ${a.mark}`} strokeWidth={1.5} aria-hidden />
                <span className="flex items-center justify-between gap-4 pt-10 mt-auto text-2xl font-bold tracking-[-0.02em]">
                  {a.title}
                  <ArrowUpRight aria-hidden className="size-6 transition-transform duration-300 shrink-0 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </span>
                <span className="mt-3 block max-w-[34ch] text-ink/80">{a.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="why-heading" className={wrap}>
        <div className="overflow-hidden rounded-xl bg-[linear-gradient(120deg,#1a6e36_0%,#1a6e36_55%,#195e7b_100%)] text-white">
          <div className="grid items-end gap-6 p-8 md:p-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <Reveal>
              <p className="text-sm font-bold tracking-wide uppercase text-sun">Why Disha</p>
              <h2 id="why-heading" className="mt-2 text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">One team from design to operation</h2>
              <p className="mt-3 max-w-[52ch] text-base text-white/80 md:text-lg">Fewer handovers between designer, supplier, contractor and operator.</p>
            </Reveal>
            <Reveal delay={0.08} className="lg:justify-self-end">
              <Button href="/quote" size="lg" variant="outline" className="!border-white !bg-white !text-band hover:!bg-lav">Request a Quote</Button>
            </Reveal>
          </div>
          <ul className="grid grid-cols-2 border-t border-white/15 lg:grid-cols-4">
            {features.map((f, i) => (
              <li key={f.title} className="border-b border-r border-white/15 [&:nth-child(2n)]:border-r-0 [&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:[&:nth-child(2n)]:border-r lg:last:border-r-0">
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="h-full p-5 sm:p-8">
                    <span aria-hidden className="grid size-12 place-items-center rounded-lg bg-white/10 text-sun sm:size-14"><f.icon className="size-7" strokeWidth={1.75} /></span>
                    <h3 className="mt-4 text-lg font-bold tracking-[-0.01em] sm:mt-5 sm:text-xl">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base">{f.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <VideoSection videos={videos} channel={settings.youtubeChannel} />

      <PhotoGallery photos={gallery} />

      <section id="contact" aria-labelledby="contact-heading" className={wrap}>
        <div className="grid overflow-hidden rounded-xl border border-slate-200 bg-white lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Reveal direction="left">
            <div className="flex flex-col h-full p-8 bg-lav md:p-12">
              <h2 id="contact-heading" className="text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Discuss your project with us</h2>
              <p className="mt-3 max-w-[48ch] text-base text-ink/75 md:text-lg">Tell us the plant type, capacity and location. If you have a water analysis or tender document, mention it in your message.</p>
              <ul className="grid gap-2 mt-6">
                {assurances.map((a) => (
                  <li key={a} className="flex items-center gap-2 font-medium"><CheckCircle className="size-5 text-brand-600" aria-hidden />{a}</li>
                ))}
              </ul>
              <a href={`tel:${settings.phones[0].replace(/\s/g, "")}`} className="flex items-center gap-4 p-4 mt-10 transition-shadow bg-white shadow-sm group rounded-lg hover:shadow-md lg:mt-auto">
                <span aria-hidden className="flex items-center justify-center size-12 shrink-0 rounded-md bg-[#d3e9f2] text-aqua"><Phone className="size-6" /></span>
                <span>
                  <span className="block font-semibold">{settings.phones[0]}</span>
                  <span className="block text-sm text-slate-600">Prefer to talk? Call us.</span>
                </span>
              </a>
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <div className="p-8 md:p-12"><EnquiryForm title="Send an Enquiry" bare source="home" /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
