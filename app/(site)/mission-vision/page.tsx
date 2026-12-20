import type { Metadata } from "next";
import { Target, Eye, Lightbulb, Users, Globe, Leaf } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Mission & Vision", description: "Our mission, vision and values at Disha Water Treatments." };

const goals = [
  { icon: Users, title: "Community Impact", description: "Provide clean water access to underserved communities through innovative and affordable solutions.", tone: "bg-[#dcecf4] text-band" },
  { icon: Globe, title: "Global Reach", description: "Expand our operations internationally to address water challenges in developing regions.", tone: "bg-[#cfe5ef] text-aqua" },
  { icon: Leaf, title: "Environmental Stewardship", description: "Minimize environmental impact through sustainable practices and eco-friendly technologies.", tone: "bg-[#bfdfec] text-ink" },
  { icon: Lightbulb, title: "Innovation Leadership", description: "Lead the industry in research and development of next-generation water treatment technologies.", tone: "bg-[#e6f1f7] text-brand-700" },
];

const principles = [
  "Environmental sustainability in all operations",
  "Transparent and ethical business practices",
  "Continuous learning and professional development",
  "Community engagement and social responsibility",
  "Quality excellence without compromise",
  "Innovation-driven solution development",
];

export default function MissionVision() {
  return (
    <>
      <PageHero title="Our Mission & Vision" subtitle="Driven by purpose, guided by vision, and committed to creating a world where clean water is accessible to all." />

      <section className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
          <Reveal direction="left" className="h-full">
            <article className="flex h-full flex-col rounded-[2rem] bg-band p-8 text-white md:p-12">
              <Target className="size-14" strokeWidth={1.5} aria-hidden />
              <h2 className="mt-6 text-3xl font-bold tracking-[-0.03em] md:text-4xl">Our Mission</h2>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-white/85">
                <p>To provide innovative, sustainable, and reliable water treatment solutions that ensure access to clean, safe water for communities, industries, and individuals worldwide.</p>
                <p>We are committed to leveraging cutting-edge technology, environmental best practices, and expert engineering to address the growing global water challenges while maintaining the highest standards of quality and service.</p>
                <p>Through our comprehensive range of water treatment systems, from residential purifiers to large-scale industrial plants, we strive to make a positive impact on public health, environmental protection, and sustainable development.</p>
              </div>
            </article>
          </Reveal>
          <Reveal direction="right" delay={0.08} className="h-full">
            <article className="flex h-full flex-col rounded-[2rem] bg-sun p-8 md:p-12">
              <Eye className="size-14" strokeWidth={1.5} aria-hidden />
              <h2 className="mt-6 text-3xl font-bold tracking-[-0.03em] md:text-4xl">Our Vision</h2>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/85">
                <p>To be the global leader in water treatment innovation, creating a world where every person has access to clean, safe water, and where industrial processes operate in harmony with environmental sustainability.</p>
                <p>We envision a future where advanced water treatment technologies are accessible, affordable, and environmentally responsible, contributing to healthier communities and a more sustainable planet.</p>
                <p>By 2030, we aim to have positively impacted millions of lives through our water treatment solutions while setting new industry standards for innovation, sustainability, and social responsibility.</p>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="goals-heading" className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <Reveal>
          <h2 id="goals-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Strategic Goals</h2>
          <p className="mt-3 max-w-[52ch] text-lg text-ink/75">Our roadmap to achieving our vision through focused initiatives and measurable objectives that drive meaningful change.</p>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {goals.map((g, i) => (
            <li key={g.title}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6">
                  <span aria-hidden className={`grid size-14 place-items-center rounded-2xl ${g.tone}`}><g.icon className="size-7" strokeWidth={1.75} /></span>
                  <h3 className="mt-6 text-xl font-bold tracking-[-0.01em]">{g.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{g.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="principles-heading" className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <div className="grid gap-10 rounded-[2rem] border border-slate-200 bg-white p-8 md:p-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <h2 id="principles-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Our Core Principles</h2>
            <p className="mt-3 text-lg text-ink/75">The fundamental beliefs that guide our decision-making and shape our company culture every day.</p>
          </div>
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p} className="flex items-start gap-4 border-t border-slate-200 py-5">
                <span className="font-heading text-3xl font-extrabold leading-none text-brand-600 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-medium leading-snug">{p}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
