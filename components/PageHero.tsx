export default function PageHero({ title, subtitle, eyebrow }: { title: string; subtitle?: string; eyebrow?: string }) {
  return (
    <section className="relative overflow-hidden text-white bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_80%_20%,#22d3ee,transparent_45%)]" aria-hidden />
      <div className="relative px-4 py-20 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:py-28">
        {eyebrow && <p className="mb-3 text-sm font-semibold tracking-widest uppercase text-accent-400">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {subtitle && <p className="max-w-2xl mt-5 text-lg text-blue-100">{subtitle}</p>}
      </div>
    </section>
  );
}
