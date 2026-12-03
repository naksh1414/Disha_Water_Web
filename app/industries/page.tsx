// REVIEW COPY: drafted from existing site wording only; owner to confirm before publishing.
import type { Metadata } from "next";
import { Home, Building2, Factory, Landmark } from "lucide-react";
import PageHero from "@/components/PageHero";
import Card from "@/components/Card";
import Button from "@/components/Button";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "Water and sewage treatment for residential, commercial, industrial and municipal clients.",
};

const sectors = [
  { icon: Home, title: "Residential", text: "Home water purifiers with genuine replacement components, and sewage treatment for housing societies." },
  { icon: Building2, title: "Commercial", text: "Purification and treatment systems for offices and commercial buildings, with maintenance and support." },
  { icon: Factory, title: "Industrial", text: "Water treatment plants and sewage treatment systems for industrial applications, designed for environmental compliance." },
  { icon: Landmark, title: "Municipal", text: "Water treatment and sewage treatment plants for municipal and public-health projects." },
];

export default function Industries() {
  return (
    <>
      <PageHero eyebrow="Industries" title="Solutions for every sector" subtitle="From homes to industrial plants, we design, supply and maintain water treatment systems matched to your needs." />
      <section className="px-4 py-20 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2">
          {sectors.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <Card hover className="h-full p-8">
                <span className="inline-flex p-3 rounded-xl bg-brand-50 text-brand-700"><s.icon className="w-6 h-6" aria-hidden /></span>
                <h2 className="mt-5 text-2xl font-semibold text-slate-900">{s.title}</h2>
                <p className="mt-2 leading-relaxed text-slate-600">{s.text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center"><Button href="/quote" size="lg">Request a Quote</Button></div>
      </section>
    </>
  );
}
