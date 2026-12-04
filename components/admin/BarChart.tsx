// Plain SVG-free bars: one column per day, height relative to the busiest day.
export default function BarChart({ data }: { data: { day: string; views: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.views));
  return (
    <div role="img" aria-label={`Page views per day, ${data.length} days, highest ${max}`} className="flex h-40 items-end gap-1">
      {data.map((d) => (
        <div key={d.day} title={`${d.day}: ${d.views}`} className="flex-1 rounded-t bg-brand-600/80 hover:bg-brand-600" style={{ height: `${Math.max(2, (d.views / max) * 100)}%`, opacity: d.views ? 1 : 0.2 }} />
      ))}
    </div>
  );
}
