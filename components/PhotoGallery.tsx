"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { GalleryPhoto } from "@/lib/content/schemas";

const MAX = 9;

export default function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const n = photos.length;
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
  const p = open === null ? null : photos[open];
  if (n === 0) return null;
  const shown = photos.slice(0, MAX);
  const hero = n >= 5;
  return (
    <section aria-labelledby="gallery-heading" className="section">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold tracking-wide uppercase text-brand-600">Gallery</p>
        <h2 id="gallery-heading" className="mt-2 text-3xl font-bold tracking-[-0.03em] md:text-4xl">Photos from site</h2>
        <p className="mt-3 text-base text-ink/75 md:text-lg">Tanks, filters, pumps and pipework at our treatment plant sites. Select a photo to enlarge it.</p>
      </Reveal>
      <ul className="mt-10 grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] md:grid-cols-4 md:auto-rows-[13rem] md:gap-4">
        {shown.map((g, i) => {
          const big = hero && i === 0;
          const more = n > MAX && i === MAX - 1;
          return (
            <li key={g.id} className={big ? "col-span-2 row-span-2" : ""}>
              <Reveal delay={(i % 4) * 0.06} className="h-full">
                <button type="button" onClick={() => setOpen(i)} aria-label={more ? `View all ${n} photos` : g.alt ? `Enlarge photo: ${g.alt}` : "Enlarge photo"} className="group relative block size-full overflow-hidden rounded-lg bg-brand-50">
                  {/* plain img: photos come from R2 or the site itself, already sized */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.image} alt={g.alt} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  {g.alt && !more && <span className="absolute inset-x-0 bottom-0 p-3 text-left text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">{g.alt}</span>}
                  {more && (
                    <span className="absolute inset-0 grid place-items-center bg-band/80 text-white">
                      <span className="text-center"><span className="block text-4xl font-extrabold tabular-nums">+{n - MAX + 1}</span><span className="text-sm font-semibold">more photos</span></span>
                    </span>
                  )}
                </button>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <dialog ref={dialog} onClose={() => setOpen(null)} onClick={(e) => e.target === dialog.current && setOpen(null)} aria-label="Photo viewer" className="m-0 size-full max-h-none max-w-none bg-transparent p-0 backdrop:bg-ink/90">
        {p && (
          <div className="relative grid size-full place-items-center p-4 md:p-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={p.id} src={p.image} alt={p.alt} className="max-h-full w-auto max-w-full rounded-md object-contain" />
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
