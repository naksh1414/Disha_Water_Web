import { INDIA_PINS, INDIA_STATES, INDIA_VIEWBOX } from "@/lib/india-map";

// Green map of India: states we have worked in are dark, the rest light. Pins mark project cities; Noida (head office) is larger.
export default function IndiaMap({ highlight, pins, home = "Noida" }: { highlight: string[]; pins: string[]; home?: string }) {
  return (
    <svg viewBox={INDIA_VIEWBOX} role="img" aria-label={`Map of India showing our work in ${highlight.join(", ")}`} className="h-auto w-full">
      {INDIA_STATES.map((s) => (
        <path key={s.name} d={s.d} className={highlight.includes(s.name) ? "fill-brand-600" : "fill-brand-200"} stroke="#f4faf6" strokeWidth="0.9" strokeLinejoin="round">
          <title>{s.name}</title>
        </path>
      ))}
      {pins.map((p) => {
        const [x, y] = INDIA_PINS[p];
        const big = p === home;
        return (
          <g key={p}>
            <circle cx={x} cy={y} r={big ? 12 : 7} className="fill-sun/60 motion-safe:animate-ping" style={{ transformOrigin: `${x}px ${y}px`, transformBox: "fill-box" }} />
            <circle cx={x} cy={y} r={big ? 7.5 : 4.5} className="fill-white" stroke="#10302a" strokeWidth={big ? 2 : 1.4}><title>{p}</title></circle>
          </g>
        );
      })}
    </svg>
  );
}
