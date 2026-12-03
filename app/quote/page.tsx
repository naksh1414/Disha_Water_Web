// REVIEW COPY: drafted from existing site wording only; owner to confirm before publishing.
import type { Metadata } from "next";
import { Phone, Mail } from "lucide-react";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Request a quote or free site assessment for water or sewage treatment from Disha Water Treatments.",
};

export default function Quote() {
  return (
    <>
      <PageHero eyebrow="Quote" title="Request a quote" subtitle="Tell us about your requirement and we will respond within 24 hours." />
      <section className="grid gap-10 px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-3">
        <div className="lg:col-span-2"><EnquiryForm title="Tell us what you need" /></div>
        <aside className="p-8 space-y-4 text-slate-700 bg-slate-50 rounded-2xl h-fit">
          <h2 className="text-xl font-semibold text-slate-900">Prefer to talk?</h2>
          {SITE.phone.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-brand-700"><Phone className="w-4 h-4" aria-hidden />{p}</a>)}
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-brand-700"><Mail className="w-4 h-4" aria-hidden />{SITE.email}</a>
        </aside>
      </section>
    </>
  );
}
