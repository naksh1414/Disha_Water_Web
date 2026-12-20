"use client";
import { useState } from "react";
import { Play } from "lucide-react";
import { youtubeId, type Video } from "@/lib/content/schemas";

// Click to play: the YouTube player only loads after the visitor asks for it, so the page stays light.
export default function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const id = youtubeId(video.url);
  if (!id) return null;
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
      <div className="relative aspect-video bg-brand-950">
        {playing ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={video.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="absolute inset-0 size-full" />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${video.title}`} className="group absolute inset-0 size-full">
            {/* plain img: YouTube thumbnail, no remote image config needed */}
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover" />
            <span className="absolute inset-0 grid place-items-center bg-brand-950/20 transition-colors group-hover:bg-brand-950/10">
              <span className="grid size-16 place-items-center rounded-full bg-white text-brand-700 shadow-lg transition-transform group-hover:scale-110"><Play className="ml-1 size-7 fill-current" aria-hidden /></span>
            </span>
          </button>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-bold tracking-[-0.01em]">{video.title}</h3>
        {video.detail && <p className="mt-1 text-sm text-slate-600">{video.detail}</p>}
      </div>
    </article>
  );
}
