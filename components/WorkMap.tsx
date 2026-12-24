import { INDIA_CITIES, INDIA_STATES, INDIA_VIEWBOX } from "@/lib/india-states-map";

// Static SVG map of India: states in `active` are filled, cities in `cities` get a labelled dot.
export default function WorkMap({ active, cities }: { active: string[]; cities: string[] }) {
  return (
    <svg viewBox={INDIA_VIEWBOX} role="img" aria-label={`Map of India. States worked in: ${active.join(", ")}.`} className="mx-auto h-auto w-full max-w-md">
      <g strokeLinejoin="round">
        {Object.entries(INDIA_STATES).map(([name, d]) => {
          const on = active.includes(name);
          return <path key={name} d={d} className={on ? "fill-brand-600 stroke-white" : "fill-slate-200 stroke-white"} strokeWidth={on ? 1.2 : 0.8}><title>{name}</title></path>;
        })}
      </g>
      {cities.map((c) => {
        const [x, y] = INDIA_CITIES[c];
        return (
          <g key={c} aria-hidden>
            <circle cx={x} cy={y} r={5} className="fill-white stroke-ink" strokeWidth={2} />
            <text x={x + 10} y={y + 4} fontSize={17} fontWeight={700} className="fill-ink" stroke="white" strokeWidth={4} paintOrder="stroke">{c}</text>
          </g>
        );
      })}
    </svg>
  );
}
