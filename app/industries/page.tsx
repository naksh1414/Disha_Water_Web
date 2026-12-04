// REVIEW COPY: drafted from existing site wording only; owner to confirm before publishing.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "Water and sewage treatment for residential, commercial, industrial and municipal clients.",
};

const sectors = [
  { title: "Industrial", text: "Water treatment plants and sewage treatment systems for industrial applications, designed for environmental compliance.", image: "/images/membrane.webp", area: "lg:col-span-3 lg:row-span-2" },
  { title: "Municipal", text: "Water treatment and sewage treatment plants for municipal and public-health projects.", image: "/images/stock/19281034.webp", area: "lg:col-span-2" },
  { title: "Commercial", text: "Purification and treatment systems for offices and commercial buildings, with maintenance and support.", image: "/images/stock/2280571.webp", area: "lg:col-span-2" },
  { title: "Residential", text: "Home water purifiers with genuine replacement components, and sewage treatment for housing societies.", image: "/images/stock/416528.webp", area: "lg:col-span-5" },
];

export default function Industries() {
  return (
    <>
      <PageHero title="Solutions for every sector" image="/images/stock/19517566.webp" subtitle="From homes to industrial plants, we design, supply and maintain water treatment systems matched to your needs." />

      <section aria-label="Sectors" className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {sectors.map((s, i) => (
            <li key={s.title} className={`${s.area} ${i === 0 ? "min-h-[26rem]" : "min-h-[16rem]"}`}>
              <Reveal delay={i * 0.06} className="h-full">
                <Link href="/quote" className="group relative block h-full min-h-[inherit] overflow-hidden rounded-3xl bg-brand-100">
                  <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" aria-hidden />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 text-white">
                    <div>
                      <h2 className="text-2xl font-bold tracking-[-0.02em] md:text-3xl">{s.title}</h2>
                      <p className="mt-1.5 max-w-md text-sm text-white/85">{s.text}</p>
                    </div>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"><ArrowUpRight className="size-5" aria-hidden /><span className="sr-only">Request a quote for {s.title}</span></span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <CtaPanel />
    </>
  );
}
