import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, CheckCircle, Users, Award, Zap, Shield, Waves, Droplets, Factory, Phone } from "lucide-react";
import Button from "@/components/Button";
import CertificateCarousel from "@/components/CertificateCarousel";
import EnquiryForm from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site";
import { getCertificates, getSettings } from "@/lib/content/store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: { absolute: `${SITE.name} - Water Treatment & Purification Experts` },
  description: SITE.description,
};

const features = [
  { icon: Shield, title: "ISO Certified Quality", description: "Premium water treatment solutions meeting international quality standards with rigorous testing protocols." },
  { icon: Users, title: "Expert Engineering Team", description: "Seasoned professionals with 15+ years of specialized experience in advanced water treatment technologies." },
  { icon: Award, title: "Industry Excellence", description: "Recognized leader serving 500+ satisfied clients across residential, commercial, and industrial sectors." },
  { icon: Zap, title: "24/7 Premium Support", description: "Comprehensive round-the-clock maintenance and technical support for all our advanced systems." },
];

const services = [
  { icon: Factory, title: "Industrial Water Treatment", description: "Comprehensive water treatment plants for industrial and municipal applications with cutting-edge technology.", tone: "bg-[#dcecf4] hover:bg-[#c8dfeb]", mark: "text-band" },
  { icon: Waves, title: "Advanced Sewage Treatment", description: "State-of-the-art sewage treatment systems ensuring environmental compliance and sustainability.", tone: "bg-[#cfe5ef] hover:bg-[#bcd9e6]", mark: "text-aqua" },
  { icon: Droplets, title: "Premium Water Purifiers", description: "High-performance home and office purification systems with genuine replacement components.", tone: "bg-[#bfdfec] hover:bg-[#a2d2e3]", mark: "text-ink" },
];

const pillars = [
  { icon: Waves, title: "Pure Treatment", desc: "Advanced filtration systems for crystal clear results" },
  { icon: Shield, title: "Reliable Support", desc: "24/7 maintenance and emergency response" },
  { icon: Users, title: "Expert Team", desc: "Certified professionals with proven expertise" },
  { icon: Zap, title: "Fast Install", desc: "Quick deployment with minimal disruption" },
];

const assurances = ["Free Site Assessment", "Lifetime Support Guarantee", "24/7 Emergency Service"];

const tiles = [
  { icon: Factory, label: "Water treatment", tone: "bg-band text-white", area: "col-start-1 row-start-1" },
  { icon: Waves, label: "Sewage treatment", tone: "bg-aqua text-white", area: "col-start-1 row-start-2" },
  { icon: Droplets, label: "Purifiers and filtration", tone: "bg-sun text-ink", area: "col-start-2 row-span-2 row-start-1" },
];

const headline = "Clean water for homes, industry and cities.";
const wrap = "mx-auto max-w-6xl px-5 py-8 md:py-10";

export default async function Home() {
  const [settings, certificates] = await Promise.all([getSettings(), getCertificates()]);
  const stats = settings.homeStats;
  return (
    <>
      <section className="drift relative bg-[linear-gradient(115deg,#f4f9fb_35%,#e3f1f7_70%,#cfe5ef_100%)]">
        <div className="mx-auto grid min-h-[min(100dvh-4.5rem,40rem)] max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 py-8 md:py-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="anim-rise mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold">
              <span aria-hidden className="size-2 rounded-full bg-[#509dc1]" />
              ISO Certified Quality
            </p>
            <h1 className="text-[2.5rem] leading-[1.02] font-extrabold tracking-[-0.04em] text-balance sm:text-5xl md:text-6xl">
              {headline.split(" ").map((w, i) => (
                <span key={i}>
                  <span className="anim-rise inline-block" style={{ "--d": `${120 + i * 70}ms` } as CSSProperties}>{w}</span>{" "}
                </span>
              ))}
            </h1>
            <p style={{ "--d": "600ms" } as CSSProperties} className="anim-rise mt-6 max-w-[40ch] text-lg leading-relaxed text-slate-600">
              Engineering excellence with ISO-certified solutions, expert teams and a commitment to environmental sustainability.
            </p>
            <div style={{ "--d": "720ms" } as CSSProperties} className="anim-rise mt-9 flex flex-wrap gap-3">
              <Button href="/quote" size="lg">Request a Quote</Button>
              <Button href="/previous-works" size="lg" variant="outline" className="!border-brand-600 !text-brand-600 hover:!bg-brand-50">View Our Work</Button>
            </div>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:gap-4 lg:ml-auto lg:w-full lg:max-w-[28rem]">
            <ul aria-hidden className="grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-2 gap-3 sm:gap-4">
              {tiles.map((t, i) => (
                <li key={t.label} className={`anim-pop ${t.area}`} style={{ "--d": `${350 + i * 130}ms` } as CSSProperties}>
                  <div className={`bob flex h-full flex-col justify-between rounded-3xl p-5 sm:p-6 ${t.tone} ${t.area.includes("row-span-2") ? "min-h-72" : "min-h-36 sm:min-h-44"}`} style={{ "--d": `${-i * 1.7}s` } as CSSProperties}>
                    <t.icon className="size-14 sm:size-20" strokeWidth={1.5} />
                    <span className="text-base font-bold tracking-[-0.01em] sm:text-lg">{t.label}</span>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/previous-works" style={{ "--d": "750ms" } as CSSProperties} className="anim-pop group flex items-center gap-4 rounded-3xl border border-slate-200 bg-white/80 p-3 pr-5 transition-colors hover:border-ink/40">
              <span className="relative w-16 h-16 overflow-hidden shrink-0 rounded-xl">
                <Image src="/images/stock/35627363.webp" alt="" fill sizes="64px" className="object-cover" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-xs font-semibold tracking-wide uppercase text-brand-600">Our work</span>
                <span className="block text-lg font-bold truncate tracking-[-0.01em]">500+ projects delivered</span>
              </span>
              <ArrowUpRight aria-hidden className="size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Track record" className={wrap}>
        <Reveal>
          <h2 className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Proven Track Record of Excellence</h2>
          <p className="mt-3 max-w-[48ch] text-base text-ink/75 md:text-lg">Numbers that speak for our commitment to quality and customer satisfaction</p>
        </Reveal>
        <dl className="grid grid-cols-2 py-6 mt-8 border-y border-slate-200 gap-y-5 sm:grid-cols-4 sm:divide-x sm:divide-slate-200">
          {stats.map((t) => (
            <div key={t.label} className="px-4 text-center">
              <dd className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl tabular-nums">{t.number}</dd>
              <dt className="mt-1 text-sm text-slate-600">{t.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="services-heading" className={wrap}>
        <Reveal>
          <h2 id="services-heading" className="text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Our Premium Service Portfolio</h2>
          <p className="mt-3 max-w-[48ch] text-base text-ink/75 md:text-lg">From residential purifiers to industrial-scale treatment plants, we deliver comprehensive water solutions tailored to your needs.</p>
        </Reveal>
        <ul className="grid gap-4 mt-12 md:grid-cols-3 md:gap-5">
          {services.map((a) => (
            <li key={a.title}>
              <Link href="/services" className={`group flex h-full min-h-52 flex-col rounded-3xl p-7 transition-[background-color,transform] duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:min-h-72 ${a.tone}`}>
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
        <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-5">
          <Reveal>
            <div className="flex flex-col h-full p-8 rounded-3xl bg-lav md:p-10">
              <h2 id="why-heading" className="text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Why Choose Disha Water Treatments?</h2>
              <p className="mt-3 max-w-[48ch] text-base text-ink/75 md:text-lg">Combining cutting-edge technology with decades of expertise to deliver exceptional water solutions that exceed industry standards.</p>
              <Button href="/quote" size="lg" className="mt-10 self-start lg:mt-auto">Request a Quote</Button>
            </div>
          </Reveal>
          <ul className="grid gap-4 lg:gap-5">
            {features.map((f, i) => (
              <li key={f.title}>
                <Reveal delay={i * 0.08}>
                  <div className="flex items-center gap-5 p-6 bg-white border rounded-3xl border-slate-200 md:p-7">
                    <span aria-hidden className="flex items-center justify-center size-16 shrink-0 rounded-2xl bg-brand-50 text-brand-600"><f.icon className="size-8" strokeWidth={1.75} /></span>
                    <div>
                      <h3 className="text-xl font-bold tracking-[-0.01em]">{f.title}</h3>
                      <p className="mt-1.5 max-w-[46ch] text-slate-600">{f.description}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="pillars-heading" className={wrap}>
        <div className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="p-8 md:p-12">
            <h2 id="pillars-heading" className="text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">What you get with Disha</h2>
            <div className="grid gap-x-8 gap-y-8 mt-10 sm:grid-cols-2">
              {pillars.map((p) => (
                <div key={p.title} className="flex gap-4">
                  <span aria-hidden className="flex items-center justify-center size-12 shrink-0 rounded-xl bg-[#cfe5ef] text-aqua"><p.icon className="size-6" /></span>
                  <div>
                    <h3 className="text-lg font-bold">{p.title}</h3>
                    <p className="mt-1 text-slate-600">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-64 lg:min-h-0">
            <Image src="/images/membrane.webp" alt="Membrane filtration skid inside a treatment plant" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <CertificateCarousel certificates={certificates} />

      <section id="contact" aria-labelledby="contact-heading" className={wrap}>
        <div className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Reveal direction="left">
            <div className="flex flex-col h-full p-8 bg-lav md:p-12">
              <h2 id="contact-heading" className="text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Ready to Transform Your Water Systems?</h2>
              <p className="mt-3 max-w-[48ch] text-base text-ink/75 md:text-lg">Connect with our water treatment experts today and discover how Disha Water Treatment can revolutionize your water infrastructure with sustainable, cutting-edge solutions.</p>
              <ul className="grid gap-2 mt-6">
                {assurances.map((a) => (
                  <li key={a} className="flex items-center gap-2 font-medium"><CheckCircle className="size-5 text-brand-600" aria-hidden />{a}</li>
                ))}
              </ul>
              <a href={`tel:${settings.phones[0].replace(/\s/g, "")}`} className="flex items-center gap-4 p-4 mt-10 transition-shadow bg-white shadow-sm group rounded-2xl hover:shadow-md lg:mt-auto">
                <span aria-hidden className="flex items-center justify-center size-12 shrink-0 rounded-xl bg-[#cfe5ef] text-aqua"><Phone className="size-6" /></span>
                <span>
                  <span className="block font-semibold">{settings.phones[0]}</span>
                  <span className="block text-sm text-slate-600">Prefer to talk? Call us.</span>
                </span>
              </a>
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <div className="p-8 md:p-12"><EnquiryForm title="Schedule Consultation" bare source="home" /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
