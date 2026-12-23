import PageHero from "@/components/PageHero";
import { SITE } from "@/lib/site";

export type LegalSection = { title: string; body: (React.ReactNode | string[])[] };

// Shared layout for policy pages: a hero, a "last updated" line, then numbered sections of paragraphs and bullet lists.
export default function LegalPage({ title, intro, updated, sections }: { title: string; intro: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero title={title} subtitle={intro} />
      <section className="section">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold tracking-wide uppercase text-brand-600">Last updated: {updated}</p>
          <div className="mt-8 space-y-10">
            {sections.map((s, i) => (
              <section key={s.title} aria-labelledby={`s${i}`}>
                <h2 id={`s${i}`} className="text-xl font-bold tracking-[-0.02em] md:text-2xl">{i + 1}. {s.title}</h2>
                <div className="mt-3 space-y-3 text-base leading-relaxed text-ink/80">
                  {s.body.map((b, j) => Array.isArray(b)
                    ? <ul key={j} className="list-disc space-y-1.5 pl-6 marker:text-brand-600">{b.map((li) => <li key={li}>{li}</li>)}</ul>
                    : <p key={j}>{b}</p>)}
                </div>
              </section>
            ))}
          </div>
          <div className="mt-12 rounded-xl border border-brand-100 bg-brand-50 p-6">
            <h2 className="text-lg font-bold">Questions about this page?</h2>
            <p className="mt-2 text-ink/80">{SITE.name}, {SITE.address}. Phone: {SITE.phone.join(", ")}. Email: <a className="font-semibold text-brand-700 underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
