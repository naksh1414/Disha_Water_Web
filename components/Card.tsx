export default function Card({ children, className = "", hover = false }: { children: React.ReactNode; className?: string; hover?: boolean }) {
  return (
    <div className={`bg-white rounded-3xl border border-slate-200 transition-[transform,border-color] duration-300 ${hover ? "hover:-translate-y-1 hover:border-ink/30 motion-reduce:hover:translate-y-0" : ""} ${className}`}>
      {children}
    </div>
  );
}
