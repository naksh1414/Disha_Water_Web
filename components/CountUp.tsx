"use client";
import { useEffect, useRef, useState } from "react";

// "500+" counts 0 to 500 once visible; anything not shaped like prefix+digits+suffix (e.g. "24/7") stays static.
export default function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const m = /^(\D*)(\d+)(\D*)$/.exec(value);
  const end = m ? Number(m[2]) : 0;
  const [n, setN] = useState(end);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - t0) / duration, 1);
        setN(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  if (!m) return <span>{value}</span>;
  return <span ref={ref}>{m[1]}{n}{m[3]}</span>;
}
