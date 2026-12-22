"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Award, Building2, FileText } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { Certificate } from "@/lib/content/schemas";

type Page = { items: Certificate[]; nextCursor: string | null; total: number };

export default function ExperienceGrid({ initial }: { initial: Page }) {
  const [items, setItems] = useState(initial.items);
  const [cursor, setCursor] = useState(initial.nextCursor);
  const [error, setError] = useState(false);
  const loading = useRef(false);
  const sentinel = useRef<HTMLDivElement>(null);

  const more = useCallback(async () => {
    if (!cursor || loading.current) return;
    loading.current = true;
    setError(false);
    try {
      const res = await fetch(`/api/certificates?limit=12&cursor=${encodeURIComponent(cursor)}`);
      if (!res.ok) throw new Error();
      const page = (await res.json()) as Page;
      setItems((s) => [...s, ...page.items]);
      setCursor(page.nextCursor);
    } catch {
      setError(true);
    } finally {
      loading.current = false;
    }
  }, [cursor]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el || !cursor || error) return;
    const io = new IntersectionObserver((e) => e[0].isIntersecting && void more(), { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, [cursor, error, more]);

  if (items.length === 0) return <p className="section text-slate-600">No certificates to show yet.</p>;
  return (
    <section aria-label="Achievements" className="section">
      <p className="mb-10 flex flex-wrap items-center justify-center gap-3 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2 font-bold text-white"><Award className="size-5" aria-hidden /><span className="tabular-nums">{initial.total}</span> client certificates</span>
        <span className="text-sm font-medium text-slate-500">Showing {items.length}</span>
      </p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {items.map((c, i) => (
          <li key={c.id}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <a href={c.file} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white/80 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-ink/10">
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-50 via-white to-water-100">
                  {c.image ? <Image src={c.image} alt={`First page of ${c.title} certificate`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" /> : <FileText className="absolute inset-0 m-auto size-12 text-brand-600/40" aria-hidden />}
                  <span aria-hidden className="absolute left-4 top-4 grid size-11 place-items-center rounded-lg bg-white/95 text-brand-700 shadow-md"><Award className="size-5" /></span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-xl font-bold tracking-[-0.01em] text-balance">{c.title}</h2>
                  {c.client && <p className="mt-2 flex items-start gap-2 font-medium text-slate-700"><Building2 aria-hidden className="mt-0.5 size-4 shrink-0 text-water-600" />{c.client}</p>}
                  {c.detail && <p className="mt-1.5 text-sm leading-relaxed text-slate-500 line-clamp-2">{c.detail}</p>}
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <span className="font-semibold text-brand-700">View certificate</span>
                    <span aria-hidden className="grid size-10 place-items-center rounded-full bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white"><ArrowUpRight className="size-5" /></span>
                  </div>
                </div>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
      <div ref={sentinel} className="mt-8 h-10 text-center text-sm text-slate-500" aria-live="polite">
        {error ? <button type="button" onClick={() => void more()} className="font-semibold text-brand-600 hover:underline">Could not load more. Try again</button> : cursor ? "Loading more..." : "You have seen all certificates."}
      </div>
    </section>
  );
}
