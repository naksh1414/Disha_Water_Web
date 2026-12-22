import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import PageHero from "@/components/PageHero";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Contact Us", description: "Contact Disha Water Treatments, Sector 80 Noida, for water treatment enquiries." };

import { Reveal } from "@/components/Reveal";
import type { SettingsInput } from "@/lib/content/schemas";
import { getSettings } from "@/lib/content/store";
import { SITE } from "@/lib/site";
import Button from "@/components/Button";
const contactInfoFor = (st: SettingsInput) => [
  { icon: Phone, title: "Phone", details: st.phones, description: "24/7 Emergency Support Available", tone: "bg-[#dcecf4] text-band" },
  { icon: Mail, title: "Email", details: [st.email], description: "We respond within 24 hours", tone: "bg-[#cfe5ef] text-aqua" },
  { icon: MapPin, title: "Office", details: [st.address], description: "Monday - Friday: 8AM - 6PM", tone: "bg-[#bfdfec] text-ink" },
  { icon: Clock, title: "Business Hours", details: st.hours, description: "Emergency service available 24/7", tone: "bg-[#e6f1f7] text-brand-700" },
];

const faqs = [
  { question: "How long does installation take?", answer: "Installation time varies by system size and complexity. Residential systems typically take 1-2 days, while larger commercial or industrial systems may take several weeks." },
  { question: "Do you provide maintenance services?", answer: "Yes, we offer comprehensive maintenance packages including regular inspections, filter replacements, and 24/7 emergency support to ensure optimal system performance." },
  { question: "What's included in a free consultation?", answer: "Our free consultation includes water quality testing, needs assessment, system recommendations, and a detailed quote with no obligations." },
  { question: "Do you offer financing options?", answer: "Yes, we provide flexible financing options for both residential and commercial customers. Contact us to discuss payment plans that fit your budget." },
];

export default async function Contact() {
  const settings = await getSettings();
  const contactInfo = contactInfoFor(settings);
  const mapQuery = encodeURIComponent(`${SITE.name}, ${settings.address}`);
  return (
    <>
      <PageHero title="Contact Us" subtitle="Ready to discuss your water treatment needs? Get in touch with our expert team for a free consultation and personalized solution." />

      <section aria-labelledby="touch-heading" className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <div className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Reveal direction="left">
            <div className="flex h-full flex-col bg-lav p-8 md:p-12">
              <h2 id="touch-heading" className="text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Get in Touch</h2>
              <p className="mt-3 max-w-[48ch] text-lg text-ink/75">Have questions about our water treatment solutions? Our expert team is here to help. Contact us through any of the methods below, and we&apos;ll respond promptly.</p>
              <ul className="mt-8 grid gap-3">
                {contactInfo.map((c) => (
                  <li key={c.title} className="flex items-start gap-4 rounded-2xl bg-white p-4 shadow-sm">
                    <span aria-hidden className={`grid size-12 shrink-0 place-items-center rounded-xl ${c.tone}`}><c.icon className="size-6" /></span>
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

      <section aria-labelledby="map-heading" className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <h2 id="map-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Visit Our Office</h2>
        <div className="mt-8 overflow-hidden rounded-[2rem] border border-slate-200">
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

      <section aria-labelledby="faq-heading" className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <h2 id="faq-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Frequently Asked Questions</h2>
        <p className="mt-3 max-w-[52ch] text-lg text-ink/75">Find quick answers to common questions about our services and processes.</p>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {faqs.map((f) => (
            <li key={f.question} className="rounded-3xl border border-slate-200 bg-white p-6 md:p-7">
              <h3 className="text-lg font-bold">{f.question}</h3>
              <p className="mt-2 text-slate-600">{f.answer}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
