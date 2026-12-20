"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, FileText } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import Button from "@/components/Button";
import type { Certificate } from "@/lib/content/schemas";

export default function CertificateCarousel({ certificates }: { certificates: Certificate[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  // Slow eased glide of one card at a time. Scroll-snap is switched off while gliding or it would fight the animation.
  const glide = (el: HTMLUListElement, to: number) => {
    const from = el.scrollLeft;
    const start = performance.now();
    const ms = Math.min(2600, 1600 + Math.abs(to - from) / 2);
    el.style.scrollSnapType = "none";
    const step = (now: number) => {
      const t = Math.min((now - start) / ms, 1);
      el.scrollLeft = from + (to - from) * (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
      if (t < 1) requestAnimationFrame(step);
      else el.style.scrollSnapType = "";
    };
    requestAnimationFrame(step);
  };
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? el.clientWidth;
    const max = el.scrollWidth - el.clientWidth;
    // shortcut: wraps back to the other end with a long glide, not a seamless cloned loop
    if (dir === 1 && el.scrollLeft >= max - 4) glide(el, 0);
    else if (dir === -1 && el.scrollLeft <= 4) glide(el, max);
    else glide(el, Math.max(0, Math.min(max, el.scrollLeft + dir * (card + 16))));
  };

  // Advance every 5 seconds; hovering or focusing the carousel pauses it, and reduced-motion users get no auto-scroll.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => scroll(1), 5000);
    return () => clearInterval(t);
  }, [paused]);
  const btn = "grid size-11 place-items-center rounded-full border border-slate-200 bg-white hover:border-brand-600 hover:text-brand-600";

  if (certificates.length === 0) return null;
  return (
    <section aria-labelledby="certs-heading" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} className="mx-auto max-w-6xl px-5 py-8 md:py-10">
      <Reveal direction="left">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 id="certs-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Our Experience Certificates</h2>
          <p className="mt-3 max-w-[48ch] text-base text-ink/75 md:text-lg">Performance certificates issued by our clients. Tap one to read the original.</p>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous certificates" className={btn}><ChevronLeft className="size-5" aria-hidden /></button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next certificates" className={btn}><ChevronRight className="size-5" aria-hidden /></button>
        </div>
      </div>
      </Reveal>
      <ul ref={track} className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]">
        {certificates.map((c) => (
          <li key={c.id} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[31%]">
            <a href={c.file} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-colors hover:border-brand-600">
              <div className="relative aspect-[3/4] bg-brand-50">
                {c.image ? <Image src={c.image} alt={`First page of ${c.title} certificate`} fill sizes="(min-width: 1024px) 31vw, (min-width: 640px) 44vw, 78vw" className="object-cover object-top" /> : <FileText className="absolute inset-0 m-auto size-12 text-brand-600/40" aria-hidden />}
              </div>
              <div className="p-5">
                <h3 className="font-bold tracking-[-0.01em]">{c.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{c.client}</p>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 group-hover:underline"><FileText className="size-4" aria-hidden />View PDF</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-6 text-center"><Button href="/experience" size="lg" icon={ArrowRight} iconPosition="right">See all certificates</Button></div>
    </section>
  );
}
