import type { Metadata } from "next";
import Image from "next/image";
import { Users, Target, Heart, Award } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "About Us", description: "About Disha Water Treatments: our principles and values." };

const values = [
  { icon: Target, title: "Performance", description: "We are committed to provide our clients, the value for their money.", tone: "bg-[#dcecf4] text-band" },
  { icon: Heart, title: "Trust", description: "We enjoy exceptionally high customer loyalty and get best marks for customer satisfaction. We are reliable, fair and honest.", tone: "bg-[#e6f1f7] text-brand-700" },
  { icon: Users, title: "Teamwork", description: "Our dedicated team, works together to provide you only the BEST.", tone: "bg-[#cfe5ef] text-aqua" },
  { icon: Award, title: "Innovation", description: "We constantly look for innovation that would serve our clients competitive advantage over them.", tone: "bg-[#bfdfec] text-ink" },
];

export default function About() {
  const years = new Date().getFullYear() - 2005;
  return (
    <>
      <PageHero title="About Disha Water Treatments" subtitle="DWT believes in the 'I OWE YOU' principle and work hard to uphold it while joining hands with you. One of the most important facts about DWT is that about 95% of the buyers that have approached us and have eventually turned into our permanent customers." />

      <section className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <Reveal direction="left">
            <h2 className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Our Story</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
              <p>Established in 2005, under the banner of “DISHA ENTERPRISES” (now changed to DISHA WATER TREATMENTS PVT. LTD.) has become one of the leading company in the Water Treatment business in very short span of just FIFTEEN years.</p>
              <p>DISHA WATER TREATMENTS PVT. LTD. is an organisation which is well equipped with latest high tech ideas. Our highly dedicated Designing &amp; Development engineers aims at providing our clients with the high quality products which can be customized to meet there requirement at their fullest satisfaction.</p>
              <p>DISHA (DWT) is a supplier of comprehensive range of Effluent Treatment Plant, Sewage Treatment Plant, Water Treatment Plants, Reverse Osmosis System, Water Softener etc. Apart from this, we are also dealing in Chemicals which are used in above mentioned Water Treatment Plants.</p>
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                <Image src="/images/stock/2280571.webp" alt="Water treatment facility" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <div className="absolute -bottom-5 left-5 rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-lg shadow-ink/10">
                <p className="text-4xl font-extrabold tracking-tight text-brand-600 tabular-nums">{years}+</p>
                <p className="mt-1 text-sm font-medium text-slate-600">Years of Excellence</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <div className="rounded-[2rem] bg-lav p-8 md:p-12">
          <h2 id="values-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Our Core Values</h2>
          <p className="mt-3 max-w-[52ch] text-lg text-ink/75">These fundamental principles guide everything we do and shape our approach to delivering exceptional water treatment solutions.</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="flex h-full gap-5 rounded-3xl border border-slate-200 bg-white p-6 md:p-7">
                    <span aria-hidden className={`grid size-14 shrink-0 place-items-center rounded-2xl ${v.tone}`}><v.icon className="size-7" strokeWidth={1.75} /></span>
                    <div>
                      <h3 className="text-xl font-bold tracking-[-0.01em]">{v.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-slate-600">{v.description}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
