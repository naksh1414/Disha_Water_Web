"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { FileText } from "lucide-react";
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

  if (items.length === 0) return <p className="mx-auto my-12 max-w-6xl px-5 text-slate-600">No certificates to show yet.</p>;
  return (
    <section aria-label="Experience certificates" className="mx-auto max-w-6xl px-5 py-8 md:py-10">
      <p className="mb-6 text-lg font-semibold">{initial.total} experience certificates <span className="font-normal text-slate-500">· showing {items.length}</span></p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {items.map((c, i) => (
          <li key={c.id}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
            <a href={c.file} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-colors hover:border-brand-600">
              <div className="relative aspect-[3/4] bg-brand-50">
                {c.image ? <Image src={c.image} alt={`First page of ${c.title} certificate`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-top" /> : <FileText className="absolute inset-0 m-auto size-12 text-brand-600/40" aria-hidden />}
              </div>
              <div className="p-5">
                <h2 className="font-bold tracking-[-0.01em]">{c.title}</h2>
                {c.client && <p className="mt-1 text-sm text-slate-600">{c.client}</p>}
                {c.detail && <p className="mt-1 text-sm text-slate-500">{c.detail}</p>}
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 group-hover:underline"><FileText className="size-4" aria-hidden />View PDF</span>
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
