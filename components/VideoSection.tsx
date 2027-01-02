"use client";
import { useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import Button from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { isVideoFile, youtubeId, type Video } from "@/lib/content/schemas";

const LIST = 4;

// Featured player plus a playlist; the YouTube iframe only loads after a click, so the page stays light.
export default function VideoSection({ videos, channel }: { videos: Video[]; channel: string }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  if (videos.length === 0 && !channel) return null;
  const list = videos.slice(0, LIST);
  const cur = list[active];
  const curId = cur ? youtubeId(cur.url) : null;
  const curFile = !!cur && isVideoFile(cur.url);
  return (
    <section aria-labelledby="videos-heading" className="section">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold tracking-wide uppercase text-brand-600">On site</p>
        <h2 id="videos-heading" className="mt-2 text-3xl font-bold tracking-[-0.03em] md:text-4xl">Our plants on video</h2>
        <p className="mt-3 text-base text-ink/75 md:text-lg">See treatment plants and work in progress at our sites.</p>
      </Reveal>

      {cur && (curId || curFile) && (
        <Reveal className="mt-10">
          <div className="grid gap-4 overflow-hidden rounded-xl bg-band text-white lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-0">
            <div className="relative aspect-video bg-brand-950">
              {curFile ? (
                <video key={cur.id} src={`${cur.url}#t=0.1`} controls preload="metadata" playsInline aria-label={cur.title} className="absolute inset-0 size-full bg-black" />
              ) : playing ? (
                <iframe key={curId} src={`https://www.youtube-nocookie.com/embed/${curId}?autoplay=1&rel=0`} title={cur.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="absolute inset-0 size-full" />
              ) : (
                <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${cur.title}`} className="group absolute inset-0 size-full">
                  {/* plain img: YouTube thumbnail, no remote image config needed */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://i.ytimg.com/vi/${curId}/maxresdefault.jpg`} onError={(e) => { e.currentTarget.src = `https://i.ytimg.com/vi/${curId}/hqdefault.jpg`; }} alt="" className="size-full object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid size-20 place-items-center rounded-full bg-white text-brand-700 shadow-lg transition-transform group-hover:scale-110"><Play className="ml-1 size-8 fill-current" aria-hidden /></span>
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-5 text-left md:p-6">
                    <span className="block text-lg font-bold md:text-xl">{cur.title}</span>
                    {cur.detail && <span className="mt-1 block text-sm text-white/80">{cur.detail}</span>}
                  </span>
                </button>
              )}
            </div>
            {list.length > 1 && (
              <ul className="flex flex-col divide-y divide-white/15 lg:max-h-full lg:overflow-y-auto">
                {list.map((v, i) => {
                  const id = youtubeId(v.url);
                  if (!id && !isVideoFile(v.url)) return null;
                  const on = i === active;
                  return (
                    <li key={v.id}>
                      <button type="button" onClick={() => { setActive(i); setPlaying(false); }} aria-current={on} className={`flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-white/10 ${on ? "bg-white/10" : ""}`}>
                        <span className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-md bg-brand-950">
                          {id && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover" />
                          )}
                          <span className="absolute inset-0 grid place-items-center bg-black/25"><Play className="size-5 fill-white text-white" aria-hidden /></span>
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-bold tracking-wide uppercase text-sun">{on ? "Now showing" : `Video ${i + 1}`}</span>
                          <span className="mt-0.5 block font-semibold leading-snug line-clamp-2">{v.title}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </Reveal>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {videos.length > LIST && <Button href="/videos" size="lg" icon={ArrowRight} iconPosition="right">See all videos</Button>}
        {channel && <Button href={channel} size="lg" variant="outline" className="!border-brand-600 !text-brand-600 hover:!bg-brand-50">Visit our YouTube channel</Button>}
      </div>
    </section>
  );
}
