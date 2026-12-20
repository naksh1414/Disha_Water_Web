import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import VideoCard from "@/components/VideoCard";
import { getAllVideos } from "@/lib/content/youtube";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Videos", description: "Videos of Disha Water Treatments plants and ongoing work on site." };

export default async function Page() {
  const { videos, channel } = await getAllVideos();
  return (
    <>
      <PageHero title="Videos" subtitle="Watch our plants and ongoing work on site." />
      <section className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        {videos.length === 0 ? <p className="text-slate-600">No videos yet.</p> : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">{videos.map((v) => <li key={v.id}><VideoCard video={v} /></li>)}</ul>
        )}
        {channel && <div className="mt-8 text-center"><Button href={channel} size="lg">Visit our YouTube channel</Button></div>}
      </section>
    </>
  );
}
