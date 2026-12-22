// Shimmering placeholders for pages that are waiting on the database. Decorative, so hidden from screen readers.
export const Shimmer = ({ className = "" }: { className?: string }) => <div aria-hidden className={`shimmer ${className}`} />;

export function HeroSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <Shimmer className="h-12 w-2/3 max-w-xl md:h-14" />
      <Shimmer className="mt-5 h-5 w-full max-w-md" />
      <Shimmer className="mt-2 h-5 w-3/4 max-w-sm" />
    </div>
  );
}

export function CardGridSkeleton({ count = 6, image = true }: { count?: number; image?: boolean }) {
  return (
    <ul aria-hidden className="mx-auto grid max-w-6xl gap-4 px-5 py-8 md:grid-cols-2 md:py-10 lg:grid-cols-3 lg:gap-5">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          {image && <Shimmer className="aspect-[16/10] rounded-none" />}
          <div className="p-7">
            <Shimmer className="size-14 rounded-lg" />
            <Shimmer className="mt-6 h-7 w-3/4" />
            <Shimmer className="mt-4 h-4 w-full" />
            <Shimmer className="mt-2 h-4 w-5/6" />
            <div className="mt-6 flex gap-2"><Shimmer className="h-6 w-20 rounded-full" /><Shimmer className="h-6 w-20 rounded-full" /></div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function DetailSkeleton() {
  return (
    <>
      <HeroSkeleton />
      <div aria-hidden className="mx-auto max-w-6xl px-5 pb-10">
        <Shimmer className="aspect-[21/9] w-full rounded-xl" />
        <Shimmer className="mt-8 h-5 w-full max-w-2xl" />
        <Shimmer className="mt-2 h-5 w-5/6 max-w-xl" />
        <div className="mt-8 grid gap-4 lg:grid-cols-2"><Shimmer className="h-48 rounded-xl" /><Shimmer className="h-48 rounded-xl" /></div>
      </div>
    </>
  );
}
