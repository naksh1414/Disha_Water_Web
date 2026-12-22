// REVIEW COPY: drafted from existing site wording only; owner to confirm before publishing.
import type { Metadata } from "next";
import { Plus, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import Button from "@/components/Button";
import { getSettings } from "@/lib/content/store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Disha Water Treatments' services, support and contact.",
};

const faqs = [
  { q: "What do you offer?", a: "Water treatment plants, sewage treatment plants, water purifiers and parts, filtration systems, and maintenance and consultation services." },
  { q: "Who do you work with?", a: "Residential, commercial, industrial and municipal clients." },
  { q: "Do you offer a site assessment?", a: "Yes, we offer a free site assessment. Send a request through the quote page or call us." },
  { q: "How quickly do you reply?", a: "We respond to enquiries within 24 hours." },
  { q: "Do you provide support after installation?", a: "Yes. We provide maintenance and technical support, and emergency service is available." },
  { q: "Where are you located and what are your hours?", a: "A-4/5, Sector 80, Phase II, Noida 201305 (U.P.), India. Mon-Fri 9:00 AM - 6:00 PM, Sat 9:00 AM - 5:00 PM." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default async function FAQ() {
  const settings = await getSettings();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero title="Frequently asked questions" subtitle="Quick answers before you get in touch." />

      <section aria-label="Questions" className="section">
        <div className="mx-auto max-w-3xl divide-y divide-brand-600/20 border-y border-brand-600/20">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i, 5) * 0.05}>
              <details open={i === 0} className="group py-2">
                <summary className="flex cursor-pointer list-none items-center gap-5 py-5 [&::-webkit-details-marker]:hidden">
                  <span aria-hidden className="font-heading text-2xl font-extrabold text-brand-600/60 tabular-nums transition-colors group-open:text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-lg font-bold leading-snug md:text-xl">{f.q}</span>
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full border border-brand-600/40 text-brand-700 transition-colors group-open:border-brand-600 group-open:bg-brand-600 group-open:text-white"><Plus className="size-5 transition-transform group-open:rotate-45" /></span>
                </summary>
                <p className="max-w-[60ch] pb-5 pl-[3.25rem] pr-4 leading-relaxed text-slate-600 md:pl-[3.75rem]">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="ask-heading" className="section">
        <Reveal>
          <div className="flex flex-col items-center gap-6 rounded-xl bg-band p-8 text-center text-white md:p-12">
            <h2 id="ask-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Still have a question?</h2>
            <p className="max-w-[44ch] text-lg text-white/80">Our team replies within 24 hours.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={`tel:${settings.phones[0].replace(/\s/g, "")}`} className="inline-flex items-center gap-2.5 rounded-md bg-white px-6 py-3.5 font-semibold text-band transition-colors hover:bg-lav"><Phone aria-hidden className="size-5" />{settings.phones[0]}</a>
              <Button href="/contact" variant="glass" size="lg">Contact us</Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
