export default function Card({ children, className = "", hover = false }: { children: React.ReactNode; className?: string; hover?: boolean }) {
  return (
    <div className={`bg-white rounded-3xl border border-brand-100 shadow-sm shadow-brand-900/5 transition-[transform,border-color,box-shadow] duration-300 ${hover ? "hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-600/10" : ""} ${className}`}>
      {children}
    </div>
  );
}
