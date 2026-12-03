export default function Card({ children, className = "", hover = false }: { children: React.ReactNode; className?: string; hover?: boolean }) {
  return (
    <div className={`bg-white rounded-2xl border border-zinc-200 transition-[transform,border-color,box-shadow] duration-300 ${hover ? "hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_12px_30px_-12px_rgba(11,19,23,0.18)]" : ""} ${className}`}>
      {children}
    </div>
  );
}
