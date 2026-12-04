// REVIEW COPY: drafted from existing site wording only; owner to confirm before publishing.
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "How We Work",
  description: "Our process: site assessment, design, installation and ongoing maintenance support.",
};

const steps = [
  { title: "Site Assessment", text: "We visit your site and assess your water source, quality and requirement. Free site assessment." },
  { title: "Design & Proposal", text: "Our engineers design a treatment solution suited to your site and share a clear proposal." },
  { title: "Installation", text: "We supply and install the plant or system with minimal disruption to your operations." },
  { title: "Maintenance & Support", text: "Ongoing maintenance, genuine spares and technical support for your system." },
];

export default function Process() {
  return (
    <>
      <PageHero eyebrow="Process" title="How we work" subtitle="A clear path from your first call to a running system." />
      <section className="max-w-4xl px-4 py-20 mx-auto sm:px-6 lg:px-8">
        <ol className="space-y-6">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08} className="flex gap-5 p-6 bg-white border rounded-2xl border-slate-200">
                <span className="flex items-center justify-center w-12 h-12 text-lg font-semibold tracking-tight text-white rounded-full shrink-0 bg-brand-700">{i + 1}</span>
                <div>
                  <h2 className="text-xl font-semibold text-ink">{s.title}</h2>
                  <p className="mt-1 text-slate-600">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center"><Button href="/quote" size="lg">Start with a Site Assessment</Button></div>
      </section>
    </>
  );
}
