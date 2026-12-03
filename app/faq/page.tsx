// REVIEW COPY: drafted from existing site wording only; owner to confirm before publishing.
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";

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

export default function FAQ() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow="FAQ" title="Frequently asked questions" subtitle="Quick answers before you get in touch." />
      <section className="max-w-3xl px-4 py-20 mx-auto sm:px-6 lg:px-8">
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="p-5 bg-white border group rounded-2xl border-slate-200 open:shadow-sm">
              <summary className="font-semibold cursor-pointer text-slate-900">{f.q}</summary>
              <p className="mt-3 text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 text-center"><Button href="/contact" variant="outline" size="lg">Still have a question? Contact us</Button></div>
      </section>
    </>
  );
}
