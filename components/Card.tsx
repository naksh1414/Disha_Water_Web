export default function Card({ children, className = "", hover = false }: { children: React.ReactNode; className?: string; hover?: boolean }) {
  return (
    <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm transition-all duration-300 ${hover ? "hover:-translate-y-1 hover:shadow-lg hover:border-brand-200" : ""} ${className}`}>
      {children}
    </div>
  );
}
