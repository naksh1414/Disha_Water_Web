// REVIEW COPY: drafted from existing site wording only; owner to confirm before publishing.
import type { Metadata } from "next";
import { CheckCircle, Phone, Mail } from "lucide-react";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { getSettings } from "@/lib/content/store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Request a quote or free site assessment for water or sewage treatment from Disha Water Treatments.",
};

const assurances = ["Free Site Assessment", "Lifetime Support Guarantee", "24/7 Emergency Service"];

export default async function Quote({ searchParams }: { searchParams: Promise<{ solution?: string }> }) {
  const settings = await getSettings();
  const solution = ((await searchParams).solution ?? "").slice(0, 100).trim();
  return (
    <>
      <PageHero title="Request a quote" subtitle="Tell us about your requirement and we will respond within 24 hours." />

      <section aria-labelledby="quote-h" className="section">
        <div className="grid overflow-hidden rounded-xl border border-slate-200 bg-white lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Reveal direction="left">
            <div className="flex h-full flex-col bg-lav p-8 md:p-12">
              <h2 id="quote-h" className="text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Tell us what you need</h2>
              <p className="mt-3 max-w-[44ch] text-lg text-ink/75">Share a few details about your site and requirement. We will come back with a clear proposal.</p>
              <ul className="mt-6 grid gap-2">
                {assurances.map((a) => (
                  <li key={a} className="flex items-center gap-2 font-medium"><CheckCircle className="size-5 text-brand-600" aria-hidden />{a}</li>
                ))}
              </ul>
              <div className="mt-10 grid gap-3 lg:mt-auto">
                <p className="font-semibold">Prefer to talk?</p>
                {settings.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
                    <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-md bg-[#cfe5ef] text-aqua"><Phone className="size-5" /></span>
                    <span className="font-semibold">{p}</span>
                  </a>
                ))}
                <a href={`mailto:${settings.email}`} className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
                  <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-md bg-[#dcecf4] text-band"><Mail className="size-5" /></span>
                  <span className="min-w-0 break-words font-semibold">{settings.email}</span>
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <div className="p-8 md:p-12"><EnquiryForm title="Request a Quote" bare source="quote" defaultMessage={solution ? `I would like a quotation for: ${solution}.\n\nSite and requirement details: ` : ""} /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
