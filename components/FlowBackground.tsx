"use client";
import { useEffect, useRef } from "react";

// Soft colour blobs behind the site. Scroll drives them at different speeds through an eased value,
// so the page seems to flow rather than jump. Fixed, non-interactive, off with reduced motion.
const BLOBS = [
  { cls: "left-[6%] top-[12%] size-[34rem] bg-water-300/20", x: 160, y: 140, sx: 1100, sy: 800, p: 0 },
  { cls: "right-[4%] top-[38%] size-[30rem] bg-brand-300/20", x: 190, y: 120, sx: 950, sy: 1000, p: 2 },
  { cls: "left-[28%] bottom-[2%] size-[32rem] bg-water-200/30", x: 140, y: 160, sx: 1250, sy: 900, p: 4 },
];
export default function FlowBackground() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const blobs = [...el.querySelectorAll<HTMLElement>("[data-blob]")];
    let cur = window.scrollY, raf = 0;
    const draw = () => {
      raf = 0;
      cur += (window.scrollY - cur) * 0.08;
      blobs.forEach((b, i) => {
        const d = BLOBS[i];
        b.style.transform = `translate3d(${Math.sin(cur / d.sx + d.p) * d.x}px, ${Math.sin(cur / d.sy + d.p + 1) * d.y - cur * 0.04}px, 0)`;
      });
      if (Math.abs(window.scrollY - cur) > 0.3) raf = requestAnimationFrame(draw);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw();
    window.addEventListener("scroll", kick, { passive: true });
    return () => { window.removeEventListener("scroll", kick); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={root} aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {BLOBS.map((b, i) => <div key={i} data-blob className={`absolute rounded-full blur-[100px] will-change-transform ${b.cls}`} />)}
    </div>
  );
}
