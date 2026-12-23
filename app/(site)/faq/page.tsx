// REVIEW COPY: drafted from existing site wording only; owner to confirm before publishing.
import type { Metadata } from "next";
import { Plus, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import Button from "@/components/Button";
import { getSettings } from "@/lib/content/store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "STP, ETP & WTP Questions Answered", alternates: { canonical: "/faq" },
  description: "Answers on STP, ETP and WTP projects, plant upgrades, O&M contracts, BOT/BOO/BOOT models and how to request a quotation.",
};

const faqs = [
  { q: "What types of plants do you build?", a: "Sewage treatment plants (STP), effluent treatment plants (ETP) and water treatment plants (WTP). We also supply water purifiers and water management systems." },
  { q: "What is the difference between an STP and an ETP?", a: "An STP treats domestic sewage from toilets, kitchens and bathrooms. An ETP treats wastewater from industrial processes, which can contain chemicals, colour, oil or a high organic load. A site with both should have the two streams assessed separately." },
  { q: "What do KLD and MLD mean?", a: "They measure plant capacity. KLD is kilolitres per day: 1 KLD is 1,000 litres a day. MLD is million litres per day: 1 MLD is 1,000 KLD." },
  { q: "Which process is better for an STP: MBBR, SBR or MBR?", a: "It depends on the site. MBBR suits compact plants and upgrades. SBR treats and settles in one tank, in timed cycles. MBR gives very clear treated water but needs more careful operation. We compare them against your sewage load, space and outlet standard." },
  { q: "How much does an STP or ETP cost?", a: "Cost depends on capacity, the sewage or effluent analysis, the treatment process, civil work and the outlet standard. Send us these details through the quote page and we will prepare a quotation." },
  { q: "Which areas do you work in?", a: "Our office is in Noida, Uttar Pradesh. We have worked in Uttar Pradesh, Delhi, Haryana, Himachal Pradesh and Uttarakhand." },
  { q: "Who are your clients?", a: "Government departments, municipal bodies, schools, hospitals, corporate offices and industrial units. Industries we serve include pharma, dairy, dyeing and textile, and sugar." },
  { q: "Can you take up a complete project?", a: "Yes. Our scope covers design, detailed engineering, procurement, fabrication, civil construction, erection, commissioning and operation and maintenance. You can also appoint us for a single part of this work." },
  { q: "Do you work on existing plants?", a: "Yes. We carry out plant and process audits, upgrades, and automation with PLC/SCADA. We also take up operation and maintenance contracts." },
  { q: "Do you take up BOT, BOO or BOOT projects?", a: "Yes. We consider Build-Operate-Transfer, Build-Own-Operate and Build-Own-Operate-Transfer projects. Terms depend on the project." },
  { q: "Can you test a treatment process before the plant is built?", a: "Yes. We offer treatability studies and pilot plant trials on your water or effluent." },
  { q: "What support do you provide after commissioning?", a: "Operator training, operation and maintenance contracts, and 24/7 maintenance support. Lifetime support is also available, subject to terms and conditions." },
  { q: "Do you have experience certificates for tenders?", a: "Yes. Experience and performance certificates can be viewed on the Achievements page." },
  { q: "Is the site assessment free?", a: "No. Site assessments are charged separately. Contact us with your location and requirement for details." },
  { q: "How soon do you reply to enquiries?", a: "Within 48 hours. For anything urgent, please call us." },
  { q: "Where are you located and what are your hours?", a: "A 4/5, Sector 80, Phase II, Noida 201305, Uttar Pradesh, India. Mon-Fri 9 AM - 6 PM, Sat 9 AM - 5 PM." },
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
      <PageHero title="STP, ETP and WTP questions" subtitle="Common questions from departments, institutions and industrial buyers." />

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
            <p className="max-w-[44ch] text-lg text-white/80">We reply within 48 hours. For anything urgent, please call us.</p>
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
