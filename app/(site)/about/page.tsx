import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, BadgeCheck, CheckCircle2, ClipboardCheck, LifeBuoy, PencilRuler, Wrench, Eye, GraduationCap, HandHeart, Heart, Leaf, Lightbulb, Quote, Scale, Target, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import { Reveal } from "@/components/Reveal";
import { getSettings, getSolutions } from "@/lib/content/store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "About Us", description: "About Disha Water Treatments: our story, founder's note, mission, vision and values." };

const values = [
  { icon: Target, title: "Performance", description: "We are committed to provide our clients the value for their money." },
  { icon: Heart, title: "Trust", description: "We are reliable, fair and honest, and we earn the loyalty of our customers." },
  { icon: Users, title: "Teamwork", description: "Our dedicated team works together to provide you only the best." },
  { icon: Award, title: "Innovation", description: "We constantly look for better ways to give our clients a competitive advantage." },
];

const steps = [
  { icon: ClipboardCheck, title: "Site Assessment", text: "We visit your site and assess your water source, quality and requirement. Free site assessment.", points: ["Site visit", "Water source and quality review", "Requirement discussion"] },
  { icon: PencilRuler, title: "Design & Proposal", text: "Our engineers design a treatment solution suited to your site and share a clear proposal.", points: ["Plant design for your site", "Clear proposal and quotation"] },
  { icon: Wrench, title: "Installation", text: "We supply and install the plant or system with minimal disruption to your operations.", points: ["Supply of equipment", "Installation and commissioning"] },
  { icon: LifeBuoy, title: "Maintenance & Support", text: "Ongoing maintenance, genuine spares and technical support for your system.", points: ["Routine maintenance", "Genuine spares", "Technical support"] },
];

const story = [
  { label: "2005", title: "Where we began", text: "We started under the banner of Disha Enterprises, with a simple aim: water treatment equipment that works, backed by honest service." },
  { label: "Growth", title: "Disha Water Treatments Pvt. Ltd.", text: "As the work grew, the enterprise became a company, with design and development engineers who customise each plant to the client's requirement." },
  { label: "Today", title: "A full range, for two scales", text: "Effluent, sewage and water treatment plants, reverse osmosis systems, softeners and their chemicals, for industry and for municipal bodies." },
];

const principles = [
  { icon: Leaf, title: "Environment first", text: "Every plant we build is meant to return cleaner water to nature." },
  { icon: Scale, title: "Honest dealings", text: "Transparent, ethical business practice with every client." },
  { icon: GraduationCap, title: "Always learning", text: "Continuous learning and professional development for our team." },
  { icon: HandHeart, title: "Community minded", text: "Community engagement and social responsibility in our work." },
  { icon: BadgeCheck, title: "Quality, no compromise", text: "We hold our equipment and service to a high standard." },
  { icon: Lightbulb, title: "Built on innovation", text: "Solutions developed through ideas, not habit." },
];

export default async function About() {
  const [settings, solutions] = await Promise.all([getSettings(), getSolutions()]);
  const years = new Date().getFullYear() - 2005;
  const note = settings.founderNote.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const stats = [
    { value: String(solutions.length), label: "Treatment solutions" },
    { value: "2", label: "Scales served: industrial and municipal" },
  ];

  return (
    <>
      <PageHero title="About Disha Water Treatments" subtitle="Water treatment engineered for industry, municipalities and nature, since 2005." />

      {/* Story */}
      <section aria-labelledby="story-heading" className="section">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold tracking-wide uppercase text-brand-600">Since 2005</p>
          <h2 id="story-heading" className="mt-2 text-3xl font-bold tracking-[-0.03em] md:text-4xl">Our story</h2>
          <p className="mt-3 text-lg text-ink/75">From a small enterprise to a team that designs, builds and maintains treatment plants for industry and municipalities.</p>
        </Reveal>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal direction="left">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <div data-parallax="0.1" className="absolute inset-x-0 -inset-y-[12%]"><Image src="/images/stock/19517566.webp" alt="Aerial view of a water treatment plant" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" /></div>
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-5 right-5 rounded-lg bg-brand-600 px-6 py-4 text-white shadow-lg shadow-ink/20">
                <p className="text-4xl font-extrabold tracking-tight tabular-nums">{years}+</p>
                <p className="text-sm font-medium text-white/85">years in water treatment</p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.08}>
            <ol className="relative space-y-8 border-l-2 border-brand-200 pl-8">
              {story.map((st) => (
                <li key={st.title} className="relative">
                  <span aria-hidden className="absolute -left-[2.6rem] top-1 grid size-5 place-items-center rounded-full bg-brand-600 ring-4 ring-chalk"><span className="size-1.5 rounded-full bg-white" /></span>
                  <p className="text-sm font-bold tracking-wide uppercase text-brand-600">{st.label}</p>
                  <h3 className="mt-1 text-xl font-bold tracking-[-0.01em]">{st.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-slate-600">{st.text}</p>
                </li>
              ))}
            </ol>
            <Link href="/solutions" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-700 hover:underline">See our solutions<ArrowRight aria-hidden className="size-4" /></Link>
          </Reveal>
        </div>

        <ul className="mt-14 grid divide-y divide-brand-600/20 border-y border-brand-600/20 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {stats.map((s) => (
            <li key={s.label} className="px-6 py-8 text-center">
              <p className="text-4xl font-extrabold tracking-tight text-brand-600 tabular-nums">{s.value}</p>
              <p className="mt-1 text-sm font-medium text-slate-600">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* How we work */}
      <section id="process" aria-labelledby="process-heading" className="section scroll-mt-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold tracking-wide uppercase text-brand-600">Our process</p>
          <h2 id="process-heading" className="mt-2 text-3xl font-bold tracking-[-0.03em] md:text-4xl">How we work</h2>
          <p className="mt-3 text-lg text-ink/75">A clear path from your first call to a running system.</p>
        </Reveal>
        <ol className="mt-10 grid gap-4 lg:grid-cols-4 lg:gap-5">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white/80 p-7 pt-8 backdrop-blur-sm">
                  <span aria-hidden className="pointer-events-none absolute right-4 top-3 font-heading text-6xl font-extrabold leading-none text-brand-100">{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden className={`relative grid size-14 place-items-center rounded-lg text-white shadow-md ${i % 2 ? "bg-water-600" : "bg-brand-600"}`}><s.icon className="size-7" strokeWidth={1.75} /></span>
                  <p className="relative mt-5 text-sm font-bold tracking-wide uppercase text-brand-600">Step {i + 1}</p>
                  <h3 className="relative mt-1 text-2xl font-bold tracking-[-0.02em] text-balance">{s.title}</h3>
                  <p className="relative mt-3 leading-relaxed text-slate-600">{s.text}</p>
                  <ul className="relative mt-5 grid gap-2 border-t border-slate-200 pt-5">
                    {s.points.map((p) => <li key={p} className="flex items-start gap-2.5 text-sm font-medium"><CheckCircle2 aria-hidden className={`mt-0.5 size-4 shrink-0 ${i % 2 ? "text-water-600" : "text-brand-600"}`} />{p}</li>)}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Mission and vision */}
      <section aria-labelledby="mv-heading" className="section">
        <Reveal>
          <h2 id="mv-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl text-center">Mission &amp; vision</h2>
          <p className="mx-auto text-center mt-3 max-w-[56ch] text-lg text-ink/75">Driven by purpose and guided by a clear picture of the future we want to help build.</p>
        </Reveal>
        <div className="mt-8 grid gap-4 lg:grid-cols-2 lg:gap-5">
          <Reveal direction="left" className="h-full">
            <article className="flex h-full flex-col rounded-xl bg-brand-700 p-8 text-white md:p-10">
              <Target aria-hidden className="size-12" strokeWidth={1.5} />
              <h3 className="mt-5 text-2xl font-bold">Our mission</h3>
              <p className="mt-3 text-lg leading-relaxed text-white/90">To provide innovative, sustainable and reliable water treatment solutions that give communities, industries and individuals access to clean, safe water.</p>
              <p className="mt-3 leading-relaxed text-white/80">We use proven technology, environmental best practice and expert engineering to meet water challenges while keeping our standards of quality and service high.</p>
            </article>
          </Reveal>
          <Reveal direction="right" delay={0.08} className="h-full">
            <article className="flex h-full flex-col rounded-xl bg-water-700 p-8 text-white md:p-10">
              <Eye aria-hidden className="size-12" strokeWidth={1.5} />
              <h3 className="mt-5 text-2xl font-bold">Our vision</h3>
              <p className="mt-3 text-lg leading-relaxed text-white/90">A future where every person has access to clean, safe water, and where industrial processes run in harmony with the environment.</p>
              <p className="mt-3 leading-relaxed text-white/80">We want advanced treatment to be accessible, affordable and environmentally responsible, so that treated water goes back to nature clean.</p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Founder's note */}
      <section aria-labelledby="founder-heading" className="section">
        <div className="overflow-hidden rounded-xl bg-band text-white">
          <div className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div className="relative min-h-72 bg-brand-800 lg:min-h-full">
              {settings.founderPhoto ? (
                // plain img: admin uploads can come from any https host
                <img src={settings.founderPhoto} alt={settings.founderName || "Founder"} className="absolute inset-0 size-full object-cover" />
              ) : (
                <div className="absolute inset-0 grid place-items-center p-8"><Image src="/logo-droplet-v5.png" alt="" width={79} height={82} className="h-28 w-auto opacity-80 brightness-0 invert" /></div>
              )}
            </div>
            <div className="p-8 md:p-12">
              <Quote aria-hidden className="size-10 text-white/40" strokeWidth={1.5} />
              <h2 id="founder-heading" className="mt-3 text-3xl font-bold tracking-[-0.03em] md:text-4xl">A note from our founder</h2>
              <div className="mt-6 max-w-[62ch] space-y-4 text-lg leading-relaxed text-white/90">
                {note.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
              </div>
              <div className="mt-8 border-t border-white/20 pt-5">
                {settings.founderName && <p className="font-heading text-xl font-bold">{settings.founderName}</p>}
                <p className="text-white/75">{settings.founderRole}, Disha Water Treatments Pvt. Ltd.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values and principles */}
      <section aria-labelledby="values-heading" className="section">
        <div className="rounded-xl bg-lav p-8 md:p-12">
          <h2 id="values-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl text-center">What we stand for</h2>
          <p className="mx-auto text-center mt-3 max-w-[52ch] text-lg text-ink/75">These principles guide everything we do and shape how we deliver water treatment.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="flex h-full gap-5 rounded-lg border border-slate-200 bg-white p-6">
                    <span aria-hidden className={`grid size-14 shrink-0 place-items-center rounded-lg ${i % 2 ? "bg-water-100 text-water-700" : "bg-brand-100 text-brand-700"}`}><v.icon className="size-7" strokeWidth={1.75} /></span>
                    <div><h3 className="text-xl font-bold tracking-[-0.01em]">{v.title}</h3><p className="mt-1.5 leading-relaxed text-slate-600">{v.description}</p></div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Core principles */}
      <section aria-labelledby="principles-heading" className="section">
        <Reveal>
          <p className="text-sm font-bold tracking-wide uppercase text-center text-brand-600">How we work</p>
          <h2 id="principles-heading" className="mt-2 text-3xl font-bold tracking-[-0.03em] md:text-4xl text-center">Our core principles</h2>
        </Reveal>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {principles.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-lg border border-slate-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg hover:shadow-ink/5">
                  <span aria-hidden className="pointer-events-none absolute -right-2 -top-4 font-heading text-8xl font-extrabold leading-none text-brand-100 transition-colors group-hover:text-brand-200">{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden className={`relative grid size-12 place-items-center rounded-md text-white ${i % 2 ? "bg-water-600" : "bg-brand-600"}`}><p.icon className="size-6" strokeWidth={1.75} /></span>
                  <h3 className="relative mt-5 text-xl font-bold tracking-[-0.01em]">{p.title}</h3>
                  <p className="relative mt-2 leading-relaxed text-slate-600">{p.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <CtaPanel />
    </>
  );
}
