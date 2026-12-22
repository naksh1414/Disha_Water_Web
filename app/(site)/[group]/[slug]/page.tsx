import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Leaf } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import Button from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { INFO_PAGES, findPage } from "@/lib/pages";

type Props = { params: Promise<{ group: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => INFO_PAGES.map(({ group, slug }) => ({ group, slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { group, slug } = await params;
  const p = findPage(group, slug);
  return p ? { title: p.title, description: p.subtitle } : {};
}

export default async function InfoPage({ params }: Props) {
  const { group, slug } = await params;
  const p = findPage(group, slug);
  if (!p) notFound();
  return (
    <>
      <PageHero title={p.title} subtitle={p.subtitle} />
      <div className="mx-auto max-w-6xl px-5 py-8 md:py-10 grid gap-5">
        {p.sections.map((s) => (
          <Reveal key={s.heading}>
            <section className="rounded-[2rem] border border-slate-200 bg-white p-8 md:p-12">
              <h2 className="text-3xl font-bold tracking-[-0.03em]">{s.heading}</h2>
              {s.body?.map((t) => <p key={t} className="mt-4 max-w-[70ch] text-lg leading-relaxed text-slate-700">{t}</p>)}
              {s.points && (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {s.points.map((x) => (
                    <li key={x} className="flex items-start gap-3 rounded-2xl bg-lav p-4 font-medium"><Leaf aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />{x}</li>
                  ))}
                </ul>
              )}
            </section>
          </Reveal>
        ))}
        {p.cta && <div className="flex justify-center"><Button href={p.cta.href} size="lg">{p.cta.label}</Button></div>}
      </div>
      <CtaPanel title="Let's keep nature clean, together" text="Talk to our team about water, waste and land treatment for your site." />
    </>
  );
}
