import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import Button from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import { getServices } from "@/lib/content/store";
import { SERVICE_GROUPS } from "@/lib/service-icons";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "STP, ETP & WTP Services in Noida", alternates: { canonical: "/services" }, description: "Design, procurement, construction, commissioning, O&M, audits, automation and BOT/BOO/BOOT projects for STP, ETP and WTP plants." };

const BLURB: Record<string, string> = {
  "Engineering & Design": "Process, mechanical and electrical design, from first concept to detailed drawings.",
  "Supply & Construction": "Equipment, fabrication, civil work and erection, managed on site.",
  "Operation & Support": "Commissioning, operator training and long-term care for running plants.",
  "Projects, Studies & Consultancy": "Surveys, pilot studies, audits and build-operate project models.",
};

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const pad = (n: number) => String(n).padStart(2, "0");

const steps = [
  { title: "Consultation & Assessment", text: "We review your water analysis, flow, site conditions and the treated water quality you need." },
  { title: "Design & Construction", text: "We prepare the engineering, supply equipment, build and erect the plant, then commission it." },
  { title: "Support & Maintenance", text: "We train operators, take up O&M contracts and provide 24/7 maintenance support." },
];

const Services = async () => {
  const all = await getServices();
  const additionalServices = all.filter((x) => x.section === "additional");
  const groups = SERVICE_GROUPS.map((name) => ({ name, items: all.filter((x) => x.section === "core" && x.group === name) })).filter((g) => g.items.length > 0);

  return (
    <>
      <PageHero title="STP, ETP and WTP services" subtitle="Design, supply, installation, testing, commissioning and O&amp;M of treatment plants, from our office in Noida, Delhi NCR." />

      {/* overview: one card per service group, each jumps to its section */}
      <section aria-label="Service groups" className="section !pt-0">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g, i) => (
            <li key={g.name}>
              <Reveal delay={i * 0.06} className="h-full">
                <a href={`#${slug(g.name)}`} className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-600/10">
                  <span className="font-heading text-4xl font-extrabold leading-none text-brand-600/30 transition-colors group-hover:text-brand-600">{pad(i + 1)}</span>
                  <h2 className="mt-5 text-lg font-bold leading-snug tracking-[-0.01em]">{g.name}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{BLURB[g.name]}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">{g.items.length} services<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <Reveal>
          <h2 className="text-center text-3xl font-bold tracking-[-0.03em] md:text-4xl">Core Services</h2>
          <p className="mx-auto mt-3 max-w-[52ch] text-center text-lg text-ink/75">Appoint us for the full project, or for a single package such as design, supply or O&amp;M.</p>
        </Reveal>
        <div className="mt-12 space-y-14 md:space-y-20">
          {groups.map((g, i) => (
            <section key={g.name} id={slug(g.name)} aria-labelledby={`${slug(g.name)}-h`} className="scroll-mt-28">
              <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <span className="font-heading text-6xl font-extrabold leading-none text-brand-600/25">{pad(i + 1)}</span>
                  <h3 id={`${slug(g.name)}-h`} className="mt-3 text-3xl font-bold tracking-[-0.03em] text-balance">{g.name}</h3>
                  <p className="mt-3 text-ink/70">{BLURB[g.name]}</p>
                  <p className="mt-4 inline-block rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">{g.items.length} services</p>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {g.items.map((service) => (
                    <li key={service.id} className="group rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-brand-300 hover:shadow-md hover:shadow-brand-600/10">
                      <span aria-hidden className="grid size-11 place-items-center rounded-lg bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white"><ServiceIcon name={service.icon} className="size-5" /></span>
                      <h4 className="mt-4 font-bold leading-snug">{service.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{service.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      </section>

      {additionalServices.length > 0 && (
        <section aria-labelledby="additional-h" className="section">
          <div className="rounded-2xl bg-band p-8 text-white md:p-12">
            <Reveal>
              <h2 id="additional-h" className="text-center text-3xl font-bold tracking-[-0.03em] md:text-4xl">Additional Services</h2>
              <p className="mx-auto mt-3 max-w-[52ch] text-center text-lg text-white/80">Support for plants that are already built or in operation.</p>
            </Reveal>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {additionalServices.map((service, i) => (
                <li key={service.id}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <div className="flex h-full flex-col rounded-xl border border-white/15 bg-white/10 p-6 backdrop-blur transition-colors hover:bg-white/15">
                      <span aria-hidden className="grid size-12 place-items-center rounded-lg bg-white text-brand-700"><ServiceIcon name={service.icon} className="size-6" strokeWidth={1.75} /></span>
                      <h3 className="mt-5 text-lg font-bold tracking-[-0.01em]">{service.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/80">{service.description}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="process-h" className="section">
        <Reveal>
          <h2 id="process-h" className="text-center text-3xl font-bold tracking-[-0.03em] md:text-4xl">Our Process</h2>
          <p className="mx-auto mt-3 max-w-[52ch] text-center text-lg text-ink/75">Each project moves through three stages, with the scope agreed before work begins.</p>
        </Reveal>
        <ol className="relative mt-12 grid gap-6 md:grid-cols-3">
          <span aria-hidden className="absolute left-[16.7%] right-[16.7%] top-7 hidden h-0.5 bg-gradient-to-r from-brand-200 via-brand-600 to-brand-200 md:block" />
          {steps.map((st, i) => (
            <li key={st.title} className="relative text-center">
              <span className="relative z-10 mx-auto grid size-14 place-items-center rounded-full bg-brand-600 font-heading text-2xl font-extrabold text-white shadow-lg shadow-brand-600/25 ring-8 ring-chalk">{i + 1}</span>
              <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="text-xl font-bold tracking-[-0.01em]">{st.title}</h3>
                <p className="mt-2 text-slate-600">{st.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center"><Button href="/quote" size="lg">Request a Quote</Button></div>
      </section>

      <CtaPanel title="Have a tender or a plant in mind?" text="Send us the scope, capacity and location, and we will tell you how we can help." />
    </>
  );
};

export default Services;
