import { ArrowRight } from "lucide-react";
import Button from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import VideoCard from "@/components/VideoCard";
import type { Video } from "@/lib/content/schemas";

export default function VideoSection({ videos, channel }: { videos: Video[]; channel: string }) {
  if (videos.length === 0 && !channel) return null;
  return (
    <section aria-labelledby="videos-heading" className="mx-auto max-w-6xl px-5 py-8 md:py-10">
      <Reveal>
        <h2 id="videos-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Our Plants in Action</h2>
        <p className="mt-3 max-w-[48ch] text-base text-ink/75 md:text-lg">Watch videos of our ongoing work on site.</p>
      </Reveal>
      {videos.length > 0 && (
        <ul className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
          {videos.slice(0, 3).map((v, i) => (
            <li key={v.id}><Reveal delay={i * 0.08} className="h-full"><VideoCard video={v} /></Reveal></li>
          ))}
        </ul>
      )}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {videos.length > 3 && <Button href="/videos" size="lg" icon={ArrowRight} iconPosition="right">See all videos</Button>}
        {channel && <Button href={channel} size="lg" variant="outline" className="!border-brand-600 !text-brand-600 hover:!bg-brand-50">Visit our YouTube channel</Button>}
      </div>
    </section>
  );
}
