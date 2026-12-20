import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle, Users, Award, Zap, Shield, Waves, Droplets, Factory, Phone } from "lucide-react";
import Button from "@/components/Button";
import EnquiryForm from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site";
import PhotoGallery from "@/components/PhotoGallery";
import VideoSection from "@/components/VideoSection";
import { getGallery, getSettings } from "@/lib/content/store";
import { getAllVideos } from "@/lib/content/youtube";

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
  const [settings, { videos }, gallery] = await Promise.all([getSettings(), getAllVideos(), getGallery()]);
  const stats = settings.homeStats;
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#144a62_0%,#195e7b_40%,#1478a7_100%)] text-white">
        <Image src="/images/stock/35627363.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-15 mix-blend-luminosity" />
        <div aria-hidden className="absolute -right-24 -top-24 size-96 rounded-full bg-brand-400/25 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 -left-16 size-96 rounded-full bg-brand-200/20 blur-3xl" />
        <div className="relative mx-auto flex min-h-[min(100dvh-4rem,40rem)] max-w-4xl flex-col items-center justify-center px-5 pb-28 pt-14 text-center md:pb-32">
          <p className="anim-rise mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-semibold backdrop-blur">
            <span aria-hidden className="size-2 rounded-full bg-brand-200" />
            ISO Certified Quality
          </p>
          <h1 className="text-[2.5rem] leading-[1.02] font-extrabold tracking-[-0.04em] text-balance sm:text-5xl md:text-6xl lg:text-7xl">
            {headline.split(" ").map((w, i) => (
              <span key={i}>
                <span className="anim-rise inline-block" style={{ "--d": `${120 + i * 70}ms` } as CSSProperties}>{w}</span>{" "}
              </span>
            ))}
          </h1>
          <p style={{ "--d": "600ms" } as CSSProperties} className="anim-rise mt-6 max-w-[52ch] text-lg leading-relaxed text-white/85">
            Engineering excellence with ISO-certified solutions, expert teams and a commitment to environmental sustainability.
          </p>
          <div style={{ "--d": "720ms" } as CSSProperties} className="anim-rise mt-9 flex flex-wrap justify-center gap-3">
            <Button href="/quote" size="lg" variant="light">Request a Quote</Button>
            <Button href="/previous-works" size="lg" variant="glass">View Our Work</Button>
          </div>
          <ul style={{ "--d": "850ms" } as CSSProperties} className="anim-rise mt-12 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
            {tiles.map((t) => (
              <li key={t.label} className="flex items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur">
                <t.icon aria-hidden className="size-6 shrink-0" strokeWidth={1.75} />
                <span className="font-semibold">{t.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Track record" className="relative z-10 mx-auto -mt-16 max-w-6xl px-5 md:-mt-20">
        <Reveal>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-ink/10 md:p-8">
            <h2 className="text-center text-sm font-bold uppercase tracking-wide text-brand-700">Proven Track Record of Excellence</h2>
            <dl className="mt-5 grid grid-cols-2 gap-y-6 sm:grid-cols-4 sm:divide-x sm:divide-slate-200">
              {stats.map((t) => (
                <div key={t.label} className="px-4 text-center">
                  <dd className="text-3xl font-bold tracking-[-0.02em] text-brand-700 tabular-nums md:text-4xl">{t.number}</dd>
                  <dt className="mt-1 text-sm text-slate-600">{t.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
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

      <VideoSection videos={videos} channel={settings.youtubeChannel} />

      <PhotoGallery photos={gallery} />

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
