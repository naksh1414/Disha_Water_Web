// REVIEW COPY: drafted from existing site wording only; owner to confirm before publishing.
import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "How We Work",
  description: "Our process: site assessment, design, installation and ongoing maintenance support.",
};

const steps = [
  { title: "Site Assessment", text: "We visit your site and assess your water source, quality and requirement. Free site assessment.", tone: "bg-[#e1eafa]" },
  { title: "Design & Proposal", text: "Our engineers design a treatment solution suited to your site and share a clear proposal.", tone: "bg-[#d9f2f5]" },
  { title: "Installation", text: "We supply and install the plant or system with minimal disruption to your operations.", tone: "bg-[#fff1bf]" },
  { title: "Maintenance & Support", text: "Ongoing maintenance, genuine spares and technical support for your system.", tone: "bg-lav" },
];

export default function Process() {
  return (
    <>
      <PageHero title="How we work" image="/images/membrane.webp" subtitle="A clear path from your first call to a running system." />

      <section className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image src="/images/stock/19281034.webp" alt="Aerial view of a sewage treatment plant" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="mt-6"><Button href="/quote" size="lg">Start with a Site Assessment</Button></div>
          </div>
          <ol className="relative grid gap-4 before:absolute before:bottom-6 before:left-[1.65rem] before:top-6 before:w-px before:bg-slate-300 before:content-['']">
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <Reveal delay={i * 0.06}>
                  <div className={`flex gap-5 rounded-3xl p-6 md:p-8 ${s.tone}`}>
                    <span className="relative grid size-[3.25rem] shrink-0 place-items-center rounded-full bg-ink font-heading text-xl font-extrabold text-white">{i + 1}</span>
                    <div>
                      <h2 className="text-2xl font-bold tracking-[-0.02em]">{s.title}</h2>
                      <p className="mt-2 text-lg leading-relaxed text-ink/80">{s.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
