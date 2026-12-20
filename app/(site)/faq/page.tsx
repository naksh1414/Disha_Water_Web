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

      <section className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-lav p-7">
              <h2 className="text-2xl font-bold tracking-[-0.02em]">Still have a question?</h2>
              <p className="mt-2 text-ink/75">Our team replies within 24 hours.</p>
              <a href={`tel:${settings.phones[0].replace(/\s/g, "")}`} className="mt-6 flex items-center gap-3 rounded-2xl bg-white p-4 font-semibold shadow-sm hover:shadow-md">
                <span aria-hidden className="grid size-11 place-items-center rounded-xl bg-[#cfe5ef] text-aqua"><Phone className="size-5" /></span>
                {settings.phones[0]}
              </a>
              <Button href="/contact" variant="outline" className="mt-3 w-full">Contact us</Button>
            </div>
          </aside>
          <div className="grid gap-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={Math.min(i, 5) * 0.05}>
              <details open={i === 0} className="group rounded-3xl border border-slate-200 bg-white p-6 open:border-brand-200">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600"><Plus className="size-5 transition-transform group-open:rotate-45" /></span>
                </summary>
                <p className="mt-3 max-w-[60ch] leading-relaxed text-slate-600">{f.a}</p>
              </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
