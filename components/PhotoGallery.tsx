"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { galleryPhotos } from "@/lib/gallery";

export default function PhotoGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const n = galleryPhotos.length;
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open !== null && !el.open) el.showModal();
    if (open === null && el.open) el.close();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, step]);

  const btn = "absolute grid size-11 place-items-center rounded-full bg-white/90 text-ink hover:bg-white";
  const p = open === null ? null : galleryPhotos[open];
  return (
    <section aria-labelledby="gallery-heading" className="mx-auto max-w-6xl px-5 py-8 md:py-10">
      <Reveal>
        <h2 id="gallery-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">From Our Sites</h2>
        <p className="mt-3 max-w-[48ch] text-base text-ink/75 md:text-lg">Photos of treatment plants we have built and maintain. Tap a photo to enlarge it.</p>
      </Reveal>
      <ul className="mt-8 columns-2 gap-3 md:columns-3 md:gap-4">
        {galleryPhotos.map((g, i) => (
          <li key={g.src} className="mb-3 break-inside-avoid md:mb-4">
            <Reveal delay={(i % 3) * 0.08}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`Enlarge photo: ${g.alt}`} className="group block w-full overflow-hidden rounded-2xl border border-slate-200 bg-brand-50">
                <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(min-width: 768px) 33vw, 50vw" className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} onClose={() => setOpen(null)} onClick={(e) => e.target === dialog.current && setOpen(null)} aria-label="Photo viewer" className="m-0 size-full max-h-none max-w-none bg-transparent p-0 backdrop:bg-ink/90">
        {p && (
          <div className="relative grid size-full place-items-center p-4 md:p-10">
            <Image key={p.src} src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="100vw" priority className="max-h-full w-auto max-w-full rounded-xl object-contain" />
            <button type="button" onClick={() => setOpen(null)} aria-label="Close" className={`${btn} right-4 top-4`}><X className="size-5" aria-hidden /></button>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${btn} left-3 top-1/2 -translate-y-1/2`}><ChevronLeft className="size-5" aria-hidden /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${btn} right-3 top-1/2 -translate-y-1/2`}><ChevronRight className="size-5" aria-hidden /></button>
            <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-sm text-white">{open! + 1} / {n}</p>
          </div>
        )}
      </dialog>
    </section>
  );
}
