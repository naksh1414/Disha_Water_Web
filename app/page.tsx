import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, CheckCircle, Users, Award, Zap, Shield, Waves } from "lucide-react";
import Button from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site";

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
  { title: "Industrial Water Treatment", description: "Comprehensive water treatment plants for industrial and municipal applications with cutting-edge technology.", image: "/images/stock/19517566.webp" },
  { title: "Advanced Sewage Treatment", description: "State-of-the-art sewage treatment systems ensuring environmental compliance and sustainability.", image: "/images/stock/19281034.webp" },
  { title: "Premium Water Purifiers", description: "High-performance home and office purification systems with genuine replacement components.", image: "/images/stock/416528.webp" },
];

const stats = [
  { number: "500+", label: "Projects Delivered" },
  { number: "15+", label: "Years Excellence" },
  { number: "50+", label: "Expert Team" },
  { number: "24/7", label: "Support Promise" },
];

const pillars = [
  { icon: Waves, title: "Pure Treatment", desc: "Advanced filtration systems for crystal clear results" },
  { icon: Shield, title: "Reliable Support", desc: "24/7 maintenance and emergency response" },
  { icon: Users, title: "Expert Team", desc: "Certified professionals with proven expertise" },
  { icon: Zap, title: "Fast Install", desc: "Quick deployment with minimal disruption" },
];

const assurances = ["Free Site Assessment", "Lifetime Support Guarantee", "24/7 Emergency Service"];

export default function Home() {
  return (
    <>
      <section className="bg-white">
        <div className="grid items-center gap-12 px-4 pt-14 pb-16 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-12 lg:pt-20 lg:pb-24">
          <div className="lg:col-span-6">
            <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl lg:leading-[1.05]">
              Transforming water. <span className="text-brand-600">Sustaining life.</span>
            </h1>
            <p className="max-w-md mt-6 text-lg leading-relaxed text-zinc-600">
              Advanced water treatment with ISO-certified solutions, expert engineering and a commitment to sustainability.
            </p>
            <div className="flex flex-col gap-3 mt-9 sm:flex-row">
              <Button href="/quote" size="lg" icon={ArrowRight} iconPosition="right">Request a Quote</Button>
              <Button href="/previous-works" size="lg" variant="outline">View Our Work</Button>
            </div>
          </div>
          <div className="relative lg:col-span-6 aspect-[5/4] overflow-hidden rounded-3xl bg-zinc-200">
            <Image src="/images/stock/35627363.webp" alt="Aerial view of a water treatment plant with circular tanks" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-zinc-200">
        <div className="px-4 py-14 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl text-ink">Proven Track Record of Excellence</h2>
          <p className="mt-2 text-zinc-600">Numbers that speak for our commitment to quality and customer satisfaction</p>
          <dl className="grid grid-cols-2 mt-10 gap-y-8 md:grid-cols-4 md:divide-x md:divide-zinc-200">
            {stats.map((s, i) => (
              <div key={s.label} className={i > 0 ? "md:pl-8" : ""}>
                <dd className="text-5xl font-semibold tracking-tight sm:text-6xl text-ink tabular-nums">{s.number}</dd>
                <dt className="mt-2 text-sm text-zinc-500">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="px-4 py-24 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-ink lg:sticky lg:top-28">Why choose Disha Water Treatments?</h2>
            <p className="max-w-md mt-4 text-zinc-600">Combining cutting-edge technology with decades of expertise to deliver exceptional water solutions that exceed industry standards.</p>
          </Reveal>
          <ul className="lg:col-span-7 divide-y divide-zinc-200 border-y border-zinc-200">
            {features.map((f, i) => (
              <li key={f.title}>
                <Reveal delay={i * 0.05} className="flex gap-5 py-7">
                  <f.icon className="w-6 h-6 mt-1 text-brand-600 shrink-0" aria-hidden />
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-ink">{f.title}</h3>
                    <p className="max-w-lg mt-1.5 leading-relaxed text-zinc-600">{f.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-4 pb-24 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-10">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-ink">Our Premium Service Portfolio</h2>
          <p className="mt-4 text-zinc-600">From residential purifiers to industrial-scale treatment plants, we deliver comprehensive water solutions tailored to your needs.</p>
        </Reveal>
        <div className="grid gap-4 lg:grid-cols-5 lg:grid-rows-2 lg:h-[34rem]">
          {services.map((s, i) => (
            <Link key={s.title} href="/services" className={`group relative overflow-hidden rounded-3xl bg-zinc-200 min-h-[16rem] ${i === 0 ? "lg:col-span-3 lg:row-span-2" : "lg:col-span-2"}`}>
              <Image src={s.image} alt={s.title} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{s.title}</h3>
                  <p className="max-w-md mt-1.5 text-sm text-white/80">{s.description}</p>
                </div>
                <span className="grid w-10 h-10 text-ink bg-white rounded-full shrink-0 place-items-center transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"><ArrowUpRight className="w-5 h-5" aria-hidden /><span className="sr-only">Learn more about {s.title}</span></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white border-y border-zinc-200">
        <div className="grid items-center gap-12 px-4 py-24 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-12">
          <div className="relative overflow-hidden lg:col-span-5 aspect-[4/5] rounded-3xl bg-zinc-200">
            <Image src="/images/membrane.webp" alt="Membrane filtration skid inside a treatment plant" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-ink">What you get with Disha</h2>
            <div className="grid gap-x-10 gap-y-9 mt-10 sm:grid-cols-2">
              {pillars.map((p) => (
                <div key={p.title}>
                  <p.icon className="w-6 h-6 text-brand-600" aria-hidden />
                  <h3 className="mt-3 text-lg font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1 text-zinc-600">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-24 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <Reveal className="px-6 py-16 text-white rounded-3xl bg-brand-700 sm:px-14 lg:py-20">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.05]">Ready to transform your water systems?</h2>
          <p className="max-w-xl mt-5 text-lg text-brand-100">Connect with our water treatment experts today and discover how Disha Water Treatment can revolutionize your water infrastructure with sustainable, cutting-edge solutions.</p>
          <div className="flex flex-col gap-3 mt-9 sm:flex-row">
            <Link href="/quote" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 font-medium rounded-full bg-white text-ink hover:bg-brand-50 transition-colors">Schedule Consultation <ArrowRight className="w-4 h-4" aria-hidden /></Link>
            <Link href="/previous-works" className="inline-flex items-center justify-center px-7 py-3.5 font-medium text-white border rounded-full border-white/40 hover:bg-white/10 transition-colors">View Our Portfolio</Link>
          </div>
          <ul className="flex flex-wrap mt-12 gap-x-8 gap-y-3 text-brand-50">
            {assurances.map((a) => (
              <li key={a} className="flex items-center gap-2"><CheckCircle className="w-5 h-5" aria-hidden />{a}</li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
