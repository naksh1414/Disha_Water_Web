import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, CheckCircle, Users, Award, Zap, Shield, Waves } from "lucide-react";
import Button from "@/components/Button";
import Wave from "@/components/Wave";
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
      <section className="relative overflow-hidden text-white bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600">
        <div className="absolute rounded-full -top-32 -right-24 w-[32rem] h-[32rem] bg-accent-400/30 blur-3xl" aria-hidden />
        <div className="absolute w-96 h-96 rounded-full -bottom-32 -left-24 bg-brand-400/25 blur-3xl" aria-hidden />
        <div className="relative grid items-center gap-14 px-4 pt-16 pb-28 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-12 lg:pt-24 lg:pb-36">
          <div className="lg:col-span-6">
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:leading-[1.05]">
              Transforming Water.
              <span className="block text-transparent bg-gradient-to-r from-accent-300 to-white bg-clip-text">Sustaining Life.</span>
            </h1>
            <p className="max-w-md mt-6 text-lg leading-relaxed text-brand-100">
              Engineering excellence with ISO-certified solutions, expert teams and a commitment to environmental sustainability.
            </p>
            <div className="flex flex-col gap-3 mt-9 sm:flex-row">
              <Button href="/quote" size="lg" variant="light" icon={ArrowRight} iconPosition="right">Request a Quote</Button>
              <Button href="/previous-works" size="lg" variant="glass">View Our Work</Button>
            </div>
          </div>
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-white/25 shadow-2xl shadow-black/40">
              <Image src="/images/stock/35627363.webp" alt="Aerial view of a water treatment plant with circular tanks" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute flex items-center gap-3 px-5 py-4 text-brand-900 bg-white shadow-xl -bottom-6 -left-4 sm:-left-8 rounded-2xl shadow-black/20">
              <span className="grid w-11 h-11 text-white rounded-xl place-items-center bg-gradient-to-br from-brand-600 to-accent-500"><CheckCircle className="w-5 h-5" aria-hidden /></span>
              <div><p className="text-2xl font-extrabold leading-none tabular-nums">500+</p><p className="mt-1 text-xs font-medium text-slate-500">Projects Delivered</p></div>
            </div>
            <div className="absolute flex items-center gap-3 px-5 py-4 text-brand-900 bg-white shadow-xl -top-5 -right-2 sm:-right-5 rounded-2xl shadow-black/20">
              <span className="grid w-11 h-11 text-white rounded-xl place-items-center bg-gradient-to-br from-brand-600 to-accent-500"><Shield className="w-5 h-5" aria-hidden /></span>
              <div><p className="text-lg font-extrabold leading-none">ISO</p><p className="mt-1 text-xs font-medium text-slate-500">Certified Quality</p></div>
            </div>
          </div>
        </div>
        <Wave className="absolute bottom-0 text-[#f3f8ff]" />
      </section>

      <section className="px-4 pb-20 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="p-8 bg-white border shadow-xl rounded-[2rem] border-brand-100 shadow-brand-900/5 sm:p-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl text-brand-900">Proven Track Record of Excellence</h2>
            <p className="mt-2 text-slate-600">Numbers that speak for our commitment to quality and customer satisfaction</p>
          </div>
          <dl className="grid grid-cols-2 mt-10 gap-6 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="p-6 rounded-2xl bg-gradient-to-br from-brand-50 to-white border border-brand-100">
                <dd className="text-4xl font-extrabold tracking-tight sm:text-5xl text-brand-700 tabular-nums">{s.number}</dd>
                <dt className="mt-2 text-sm font-medium text-slate-600">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="px-4 pb-24 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-brand-900">Why Choose Disha Water Treatments?</h2>
          <p className="mt-4 text-lg text-slate-600">Combining cutting-edge technology with decades of expertise to deliver exceptional water solutions that exceed industry standards.</p>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06} className={i === 0 ? "lg:col-span-3" : i === 1 ? "lg:col-span-3" : "lg:col-span-3"}>
              <div className={`h-full p-8 rounded-3xl border transition-shadow hover:shadow-xl ${i === 0 ? "text-white border-transparent bg-gradient-to-br from-brand-700 to-brand-500 shadow-lg shadow-brand-600/20" : "bg-white border-brand-100 hover:shadow-brand-600/10"}`}>
                <span className={`grid w-14 h-14 rounded-2xl place-items-center ${i === 0 ? "bg-white/20 text-white" : "bg-gradient-to-br from-brand-600 to-accent-500 text-white"}`}><f.icon className="w-7 h-7" aria-hidden /></span>
                <h3 className={`mt-6 text-2xl font-bold tracking-tight ${i === 0 ? "" : "text-brand-900"}`}>{f.title}</h3>
                <p className={`mt-2 leading-relaxed ${i === 0 ? "text-brand-100" : "text-slate-600"}`}>{f.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-4 pb-24 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-10">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-brand-900">Our Premium Service Portfolio</h2>
          <p className="mt-4 text-lg text-slate-600">From residential purifiers to industrial-scale treatment plants, we deliver comprehensive water solutions tailored to your needs.</p>
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-5 lg:grid-rows-2 lg:h-[36rem]">
          {services.map((s, i) => (
            <Link key={s.title} href="/services" className={`group relative overflow-hidden rounded-3xl bg-brand-100 min-h-[16rem] shadow-lg shadow-brand-900/10 ${i === 0 ? "lg:col-span-3 lg:row-span-2" : "lg:col-span-2"}`}>
              <Image src={s.image} alt={s.title} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-900/30 to-transparent" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 text-white">
                <div>
                  <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{s.title}</h3>
                  <p className="max-w-md mt-1.5 text-sm text-brand-100">{s.description}</p>
                </div>
                <span className="grid w-11 h-11 text-white rounded-full shrink-0 place-items-center bg-gradient-to-br from-brand-500 to-accent-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"><ArrowUpRight className="w-5 h-5" aria-hidden /><span className="sr-only">Learn more about {s.title}</span></span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center"><Button href="/services" size="lg" variant="outline" icon={ArrowRight} iconPosition="right">Explore All Services</Button></div>
      </section>

      <section className="relative text-white bg-gradient-to-br from-brand-900 to-brand-700">
        <div className="absolute w-96 h-96 rounded-full -top-24 right-0 bg-accent-400/20 blur-3xl" aria-hidden />
        <div className="relative grid items-center gap-12 px-4 py-24 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">What you get with Disha</h2>
            <div className="grid gap-4 mt-10 sm:grid-cols-2">
              {pillars.map((p) => (
                <div key={p.title} className="p-6 border rounded-2xl border-white/15 bg-white/10 backdrop-blur">
                  <p.icon className="w-7 h-7 text-accent-300" aria-hidden />
                  <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
                  <p className="mt-1 text-sm text-brand-100">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative lg:col-span-5 aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl shadow-black/30">
            <Image src="/images/membrane.webp" alt="Membrane filtration skid inside a treatment plant" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="px-4 py-24 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <Reveal className="relative px-6 py-16 overflow-hidden text-white sm:px-14 lg:py-20 rounded-[2rem] bg-gradient-to-br from-brand-600 via-brand-500 to-accent-500 shadow-2xl shadow-brand-600/25">
          <div className="absolute w-80 h-80 rounded-full -right-16 -top-24 bg-white/15 blur-2xl" aria-hidden />
          <h2 className="relative max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl sm:leading-[1.08]">Ready to Transform Your Water Systems?</h2>
          <p className="relative max-w-xl mt-5 text-lg text-brand-50">Connect with our water treatment experts today and discover how Disha Water Treatment can revolutionize your water infrastructure with sustainable, cutting-edge solutions.</p>
          <div className="relative flex flex-col gap-3 mt-9 sm:flex-row">
            <Button href="/quote" size="lg" variant="light" icon={ArrowRight} iconPosition="right">Schedule Consultation</Button>
            <Button href="/previous-works" size="lg" variant="glass">View Our Portfolio</Button>
          </div>
          <ul className="relative flex flex-wrap mt-12 gap-x-8 gap-y-3 text-brand-50">
            {assurances.map((a) => (
              <li key={a} className="flex items-center gap-2 font-medium"><CheckCircle className="w-5 h-5" aria-hidden />{a}</li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
