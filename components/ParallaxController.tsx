"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Elements with data-parallax="0.1" drift against the scroll: speed is the fraction of their distance from the
// viewport centre. Eased so they trail the scroll smoothly. Put them inside an overflow-hidden parent with spare edges.
export default function ParallaxController() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const state = new WeakMap<HTMLElement, number>();
    const draw = () => {
      raf = 0;
      let busy = false;
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const target = -(r.top + r.height / 2 - vh / 2) * Number(el.dataset.parallax);
        const cur = state.get(el) ?? target;
        const next = cur + (target - cur) * 0.12;
        state.set(el, next);
        el.style.transform = `translate3d(0, ${next.toFixed(1)}px, 0)`;
        if (Math.abs(target - next) > 0.3) busy = true;
      });
      if (busy) raf = requestAnimationFrame(draw);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => { window.removeEventListener("scroll", kick); window.removeEventListener("resize", kick); cancelAnimationFrame(raf); };
  }, [pathname]);
  return null;
}
