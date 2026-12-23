import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import PageHero from "@/components/PageHero";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Contact Us in Sector 80, Noida", alternates: { canonical: "/contact" }, description: "Call or write to Disha Water Treatments Pvt Ltd, A 4/5, Sector 80, Phase II, Noida, about STP, ETP and WTP projects, O&M and tenders." };

import { Reveal } from "@/components/Reveal";
import type { SettingsInput } from "@/lib/content/schemas";
import { getSettings } from "@/lib/content/store";
import { SITE } from "@/lib/site";
import Button from "@/components/Button";
const contactInfoFor = (st: SettingsInput) => [
  { icon: Phone, title: "Phone", details: st.phones, description: "24/7 maintenance support", tone: "bg-[#dcecf4] text-band" },
  { icon: Mail, title: "Email", details: [st.email], description: "We respond within 48 hours", tone: "bg-[#cfe5ef] text-aqua" },
  { icon: MapPin, title: "Office", details: [st.address], description: "Please call before you visit", tone: "bg-[#bfdfec] text-ink" },
  { icon: Clock, title: "Business Hours", details: st.hours, description: "Maintenance support is available 24/7", tone: "bg-[#e6f1f7] text-brand-700" },
];

const faqs = [
  { question: "What should I include in an enquiry?", answer: "The type of plant, capacity in KLD or MLD, site location, and the water or effluent analysis if you have one. For a tender, include the reference and closing date." },
  { question: "How long does a project take?", answer: "It depends on capacity, civil work, site conditions and approvals. The schedule is worked out separately for each project." },
  { question: "Do you provide maintenance services?", answer: "Yes. We take up operation and maintenance contracts and provide 24/7 maintenance support. We also train plant operators." },
  { question: "Can you review a plant built by someone else?", answer: "Yes. We carry out plant and process audits and can propose repairs, upgrades or automation." },
];

export default async function Contact() {
  const settings = await getSettings();
  const contactInfo = contactInfoFor(settings);
  const mapQuery = encodeURIComponent(`${SITE.name}, ${settings.address}`);
  return (
    <>
      <PageHero title="Contact our Noida office" subtitle="Speak to us about a new plant, an upgrade, a maintenance contract or a tender." />

      <section aria-labelledby="touch-heading" className="section">
        <div className="grid overflow-hidden rounded-xl border border-slate-200 bg-white lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Reveal direction="left">
            <div className="flex h-full flex-col bg-lav p-8 md:p-12">
              <h2 id="touch-heading" className="text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Get in Touch</h2>
              <p className="mt-3 max-w-[48ch] text-lg text-ink/75">Call, email or visit our Noida office, or fill in the form with your project details.</p>
              <ul className="mt-8 grid gap-3">
                {contactInfo.map((c) => (
                  <li key={c.title} className="flex items-start gap-4 rounded-lg bg-white p-4 shadow-sm">
                    <span aria-hidden className={`grid size-12 shrink-0 place-items-center rounded-md ${c.tone}`}><c.icon className="size-6" /></span>
                    <div className="min-w-0">
                      <h3 className="font-bold">{c.title}</h3>
                      {c.details.map((d) => (
                        <p key={d} className="text-slate-700 break-words">{d}</p>
                      ))}
                      <p className="mt-1 text-sm text-slate-500">{c.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <div className="p-8 md:p-12"><EnquiryForm bare /></div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="map-heading" className="section">
        <h2 id="map-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl text-center">Visit Our Office</h2>
        <div className="mt-8 overflow-hidden rounded-xl border border-slate-200">
          <iframe
            title="Office Location Map"
            src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
            width="100%"
            height="380"
            allowFullScreen={true}
            loading="lazy"
            className="block h-[380px] w-full border-0"
          ></iframe>
        </div>
        {settings.mapLink && <div className="mt-6 flex justify-center"><Button href={settings.mapLink} size="lg">Get directions</Button></div>}
      </section>

      <section aria-labelledby="faq-heading" className="section">
        <h2 id="faq-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl text-center">Frequently Asked Questions</h2>
        <p className="mx-auto text-center mt-3 max-w-[52ch] text-lg text-ink/75">What clients usually ask before a project starts.</p>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {faqs.map((f) => (
            <li key={f.question} className="rounded-xl border border-slate-200 bg-white p-6 md:p-7">
              <h3 className="text-lg font-bold">{f.question}</h3>
              <p className="mt-2 text-slate-600">{f.answer}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
