import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle, Users, Award, Zap, Shield, Waves } from "lucide-react";
import Button from "@/components/Button";
import Card from "@/components/Card";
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
  { title: "Industrial Water Treatment", description: "Comprehensive water treatment plants for industrial and municipal applications with cutting-edge technology.", image: "/images/stock/247851.webp" },
  { title: "Advanced Sewage Treatment", description: "State-of-the-art sewage treatment systems ensuring environmental compliance and sustainability.", image: "/images/stock/433198.webp" },
  { title: "Premium Water Purifiers", description: "High-performance home and office purification systems with genuine replacement components.", image: "/images/stock/416528.webp" },
];

const stats = [
  { number: "500+", label: "Projects Delivered", icon: CheckCircle },
  { number: "15+", label: "Years Excellence", icon: Award },
  { number: "50+", label: "Expert Team", icon: Users },
  { number: "24/7", label: "Support Promise", icon: Zap },
];

const pillars = [
  { icon: Waves, title: "Pure Treatment", desc: "Advanced filtration systems for crystal clear results" },
  { icon: Shield, title: "Reliable Support", desc: "24/7 maintenance and emergency response" },
  { icon: Users, title: "Expert Team", desc: "Certified professionals with proven expertise" },
  { icon: Zap, title: "Fast Install", desc: "Quick deployment with minimal disruption" },
];

const assurances = [
  { icon: CheckCircle, text: "Free Site Assessment" },
  { icon: Shield, text: "Lifetime Support Guarantee" },
  { icon: Zap, text: "24/7 Emergency Service" },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden text-white bg-brand-900">
        <Image src="/images/stock/1714208.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-900/90 to-brand-800/40" aria-hidden />
        <div className="relative grid items-center gap-14 px-4 py-24 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-2 lg:py-32">
          <div className="space-y-7">
            <p className="inline-flex px-4 py-1.5 text-sm font-medium border rounded-full border-white/20 bg-white/10 backdrop-blur">
              India&apos;s Premier Water Treatment Experts
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Transforming <span className="text-accent-400">Water.</span>
              <span className="block mt-2 text-2xl font-semibold text-blue-100 sm:text-3xl">Sustaining Life. Engineering Excellence.</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-blue-100">
              Pioneering advanced water treatment technologies with ISO-certified solutions, expert engineering, and unwavering commitment to environmental sustainability.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Button href="/services" size="lg" icon={ArrowRight} iconPosition="right" className="!bg-accent-500 hover:!bg-accent-600 !text-slate-950">Discover Solutions</Button>
              <Button href="/contact" size="lg" variant="outline" className="!bg-transparent !text-white !border-white/40 hover:!bg-white/10">Expert Consultation</Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {pillars.map((p) => (
              <div key={p.title} className="p-5 border rounded-2xl border-white/15 bg-white/10 backdrop-blur">
                <p.icon className="w-7 h-7 text-accent-400" aria-hidden />
                <h2 className="mt-3 text-lg font-semibold">{p.title}</h2>
                <p className="mt-1 text-sm text-blue-100">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b bg-slate-50 border-slate-200">
        <div className="px-4 pt-12 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold sm:text-3xl text-slate-900">Proven Track Record of Excellence</h2>
          <p className="mt-2 text-slate-600">Numbers that speak for our commitment to quality and customer satisfaction</p>
        </div>
        <dl className="grid grid-cols-2 gap-6 px-4 py-10 mx-auto max-w-7xl sm:px-6 lg:px-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="text-sm font-medium text-slate-500">{s.label}</dt>
              <dd className="mt-1 text-3xl font-bold text-brand-700">{s.number}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-4 py-20 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl mx-auto mb-14 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-slate-900">Why Choose Disha Water Treatments?</h2>
          <p className="mt-4 text-lg text-slate-600">Combining cutting-edge technology with decades of expertise to deliver exceptional water solutions that exceed industry standards.</p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <Card hover className="h-full p-7">
                <span className="inline-flex p-3 rounded-xl bg-brand-50 text-brand-700"><f.icon className="w-6 h-6" aria-hidden /></span>
                <h3 className="mt-5 text-xl font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{f.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mx-auto mb-14 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-slate-900">Our Premium Service Portfolio</h2>
            <p className="mt-4 text-lg text-slate-600">From residential purifiers to industrial-scale treatment plants, we deliver comprehensive water solutions tailored to your needs.</p>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <Card hover className="overflow-hidden h-full">
                  <div className="relative h-56">
                    <Image src={s.image} alt={s.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-7">
                    <h3 className="text-xl font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate-600">{s.description}</p>
                    <Link href="/services" className="inline-flex items-center gap-2 mt-5 font-semibold text-brand-700 hover:text-brand-800">Learn more<span className="sr-only"> about {s.title}</span> <ArrowRight className="w-4 h-4" aria-hidden /></Link>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center"><Button href="/services" size="lg" icon={ArrowRight} iconPosition="right">Explore All Services</Button></div>
        </div>
      </section>

      <section className="px-4 py-20 mx-auto text-center max-w-5xl sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-slate-900">Ready to Transform Your Water Systems?</h2>
          <p className="max-w-3xl mx-auto mt-4 text-lg text-slate-600">Connect with our water treatment experts today and discover how Disha Water Treatment can revolutionize your water infrastructure with sustainable, cutting-edge solutions.</p>
          <div className="flex flex-col items-center justify-center gap-4 mt-8 sm:flex-row">
            <Button href="/quote" size="lg" icon={Users}>Schedule Consultation</Button>
            <Button href="/previous-works" size="lg" variant="outline" icon={Award}>View Our Portfolio</Button>
          </div>
          <ul className="grid gap-4 mt-12 md:grid-cols-3">
            {assurances.map((a) => (
              <li key={a.text} className="flex items-center justify-center gap-3 p-5 border rounded-2xl border-slate-200 bg-white">
                <a.icon className="w-5 h-5 text-accent-600" aria-hidden /><span className="font-semibold text-slate-700">{a.text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
