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
  title: { absolute: `${SITE.name} - Water Treatment & Purification Experts` },
  description: SITE.description,
};

const features = [
  { icon: Shield, title: "Reliable quality", description: "Tested equipment and a careful site check before we recommend anything." },
  { icon: Users, title: "In-house engineers", description: "Design and development engineers who customise each plant to your requirement." },
  { icon: Layers, title: "Industrial and municipal", description: "Effluent, sewage and water treatment plants, RO and softeners at both scales." },
  { icon: Zap, title: "Support after install", description: "We stay with you through commissioning and long-term maintenance." },
];

const services = [
  { icon: Factory, title: "Industrial Water Treatment", description: "Comprehensive water treatment plants for industrial and municipal applications with cutting-edge technology.", tone: "bg-[#dcf0e1] hover:bg-[#c9e8d0]", mark: "text-band" },
  { icon: Waves, title: "Advanced Sewage Treatment", description: "State-of-the-art sewage treatment systems ensuring environmental compliance and sustainability.", tone: "bg-[#d3e9f2] hover:bg-[#bfdfec]", mark: "text-aqua" },
  { icon: Droplets, title: "Premium Water Purifiers", description: "High-performance home and office purification systems with genuine replacement components.", tone: "bg-[#bfdfec] hover:bg-[#a9d3e4]", mark: "text-water-800" },
];


const assurances = ["Free Site Assessment", "Lifetime Support Guarantee", "24/7 Emergency Service"];

const tiles = [
  { icon: Factory, label: "Water treatment", tone: "bg-band text-white", area: "col-start-1 row-start-1" },
  { icon: Waves, label: "Sewage treatment", tone: "bg-aqua text-white", area: "col-start-1 row-start-2" },
  { icon: Droplets, label: "Purifiers and filtration", tone: "bg-sun text-ink", area: "col-start-2 row-span-2 row-start-1" },
];

const headline = "Clean water for cities, industry and homes.";
const wrap = "section";

export default async function Home() {
  const [settings, { videos }, gallery] = await Promise.all([getSettings(), getAllVideos(), getGallery()]);
  const stats = settings.homeStats;
  return (
    <>
      <section className="relative -mt-[76px] overflow-hidden bg-[linear-gradient(135deg,#15572c_0%,#1a6e36_55%,#195e7b_100%)] text-white">
        <div data-parallax="0.2" className="absolute inset-x-0 -inset-y-[30%]"><Image src="/images/stock/35627363.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-15 mix-blend-luminosity" /></div>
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
            Engineering excellence with dependable solutions, expert teams and a commitment to environmental sustainability.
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
            <h2 id="about-heading" className="mt-3 text-3xl font-bold tracking-[-0.03em] text-balance md:text-5xl md:leading-[1.05]">Water treatment, <span className="text-brand-600">engineered</span> for industry and nature.</h2>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-slate-600 md:text-lg">Established in 2005 as Disha Enterprises, now Disha Water Treatments Pvt. Ltd. We design, build and maintain effluent, sewage and water treatment plants, reverse osmosis systems and softeners for industry and municipal bodies.</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Wrench, title: "Made for your site", text: "Plants customised to your water" },
                { icon: Users, title: "In-house engineers", text: "Design and development team", blue: true },
                { icon: Shield, title: "Lasting support", text: "From commissioning onward" },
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
                <div data-parallax="0.1" className="absolute inset-x-0 -inset-y-[12%]"><Image src="/images/stock/19517566.webp" alt="Aerial view of a water treatment plant" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" /></div>
              </div>
              <div data-parallax="-0.07" className="absolute bottom-0 right-0 w-1/2 overflow-hidden rounded-xl border-4 border-chalk shadow-xl shadow-ink/20">
                <div className="relative aspect-square">
                  <Image src="/gallery/09.webp" alt="Clarifier tank at one of our plants" fill sizes="(min-width: 1024px) 20vw, 45vw" className="object-cover" />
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
          <h2 id="services-heading" className="text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Our Premium Service Portfolio</h2>
          <p className="mx-auto mt-3 max-w-[48ch] text-base text-ink/75 md:text-lg">From residential purifiers to industrial-scale treatment plants, we deliver comprehensive water solutions tailored to your needs.</p>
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
              <h2 id="why-heading" className="mt-2 text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Why choose Disha Water Treatments?</h2>
              <p className="mt-3 max-w-[52ch] text-base text-white/80 md:text-lg">Practical engineering, honest advice and dependable service, since 2005.</p>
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
              <h2 id="contact-heading" className="text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Ready to Transform Your Water Systems?</h2>
              <p className="mt-3 max-w-[48ch] text-base text-ink/75 md:text-lg">Connect with our water treatment experts today and discover how Disha Water Treatment can revolutionize your water infrastructure with sustainable, cutting-edge solutions.</p>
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
            <div className="p-8 md:p-12"><EnquiryForm title="Schedule Consultation" bare source="home" /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
