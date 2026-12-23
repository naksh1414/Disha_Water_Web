import type { Metadata } from "next";
import { Play } from "lucide-react";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import VideoCard from "@/components/VideoCard";
import { getAllVideos } from "@/lib/content/youtube";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Treatment Plant Videos", alternates: { canonical: "/videos" }, description: "Videos of sewage and water treatment plants and work in progress at Disha Water Treatments sites." };

export default async function Page() {
  const { videos, channel } = await getAllVideos();
  return (
    <>
      <PageHero title="Treatment plant videos" subtitle="Watch our plants and ongoing work on site." />
      <section className="section">
        {videos.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-2xl border border-brand-100 bg-gradient-to-b from-brand-50 to-white px-6 py-14 text-center shadow-sm md:py-16">
            <span className="mx-auto grid size-20 place-items-center rounded-full bg-brand-600 text-white shadow-lg shadow-brand-600/25"><Play className="ml-1 size-8 fill-current" aria-hidden /></span>
            <h2 className="mt-6 text-2xl font-bold tracking-[-0.02em] md:text-3xl">Plant videos are on their way</h2>
            <p className="mx-auto mt-3 max-w-md text-base text-ink/75">We are adding walk-throughs of our sewage, effluent and water treatment plants. Check back soon{channel ? ", or watch our latest uploads on YouTube." : "."}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {channel && <Button href={channel} size="lg">Visit our YouTube channel</Button>}
              <Button href="/previous-works" size="lg" variant="outline">See our previous works</Button>
            </div>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">{videos.map((v) => <li key={v.id}><VideoCard video={v} /></li>)}</ul>
        )}
        {videos.length > 0 && channel && <div className="mt-8 text-center"><Button href={channel} size="lg">Visit our YouTube channel</Button></div>}
      </section>
    </>
  );
}
