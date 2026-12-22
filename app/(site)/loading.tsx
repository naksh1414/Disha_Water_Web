import { CardGridSkeleton, HeroSkeleton } from "@/components/Skeleton";

// Shown by Next.js while any page under (site) waits for its data.
export default function Loading() {
  return (
    <>
      <HeroSkeleton />
      <CardGridSkeleton />
    </>
  );
}
