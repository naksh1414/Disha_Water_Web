import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import { Reveal } from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import { getServices } from "@/lib/content/store";
import { SERVICE_GROUPS } from "@/lib/service-icons";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "STP, ETP & WTP Services in Noida", alternates: { canonical: "/services" }, description: "Design, procurement, construction, commissioning, O&M, audits, automation and BOT/BOO/BOOT projects for STP, ETP and WTP plants." };

const TONES = ["bg-[#dcecf4]", "bg-[#cfe5ef]", "bg-[#bfdfec]", "bg-lav"];

const Services = async () => {
  const all = await getServices();
  const additionalServices = all.filter((x) => x.section === "additional");
  const groups = SERVICE_GROUPS.map((name, i) => ({ name, tone: TONES[i % TONES.length], items: all.filter((x) => x.section === "core" && x.group === name) })).filter((g) => g.items.length > 0);

  const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const steps = [
    { title: "Consultation & Assessment", text: "We review your water analysis, flow, site conditions and the treated water quality you need." },
    { title: "Design & Construction", text: "We prepare the engineering, supply equipment, build and erect the plant, then commission it." },
    { title: "Support & Maintenance", text: "We train operators, take up O&M contracts and provide 24/7 maintenance support." },
  ];

  return (
    <>
      <PageHero title="STP, ETP and WTP services" subtitle="Design, supply, installation, testing, commissioning and O&amp;M of treatment plants, from our office in Noida, Delhi NCR." />

      <nav aria-label="Service groups" className="sticky top-16 z-40 border-b border-slate-200 bg-chalk/95 backdrop-blur">
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 py-3">
          {groups.map((g) => (
            <li key={g.name} className="shrink-0">
              <a href={`#${slug(g.name)}`} className="block rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold transition-colors hover:border-brand-600 hover:text-brand-600">{g.name}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="section">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-[-0.03em] md:text-4xl text-center">Core Services</h2>
          <p className="mx-auto text-center mt-3 max-w-[52ch] text-lg text-ink/75">Appoint us for the full project, or for a single package such as design, supply or O&amp;M.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:gap-5">
          {groups.map((g) => (
            <section key={g.name} id={slug(g.name)} aria-labelledby={`${slug(g.name)}-h`} className={`scroll-mt-36 rounded-xl p-6 md:p-10 ${g.tone}`}>
              <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
                <div className="lg:sticky lg:top-40 lg:self-start">
                  <h3 id={`${slug(g.name)}-h`} className="text-3xl font-bold tracking-[-0.03em] text-balance">{g.name}</h3>
                  <p className="mt-2 text-ink/70">{g.items.length} services</p>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {g.items.map((service) => (
                    <li key={service.id} className="rounded-lg bg-white p-5">
                      <span aria-hidden className="grid size-10 place-items-center rounded-md bg-brand-50 text-brand-600"><ServiceIcon name={service.icon} className="size-5" /></span>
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

      <section aria-labelledby="additional-h" className="section">
        <Reveal>
          <h2 id="additional-h" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl text-center">Additional Services</h2>
          <p className="mx-auto text-center mt-3 max-w-[52ch] text-lg text-ink/75">Support for plants that are already built or in operation.</p>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {additionalServices.map((service, i) => (
            <li key={service.id}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6">
                  <span aria-hidden className="grid size-14 place-items-center rounded-lg bg-brand-600 text-white"><ServiceIcon name={service.icon} className="size-7" strokeWidth={1.75} /></span>
                  <h3 className="mt-6 text-xl font-bold tracking-[-0.01em]">{service.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{service.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="process-h" className="section">
        <div className="rounded-xl border border-slate-200 bg-white p-8 md:p-12">
          <h2 id="process-h" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl text-center">Our Process</h2>
          <p className="mx-auto text-center mt-3 max-w-[52ch] text-lg text-ink/75">Each project moves through three stages, with the scope agreed before work begins.</p>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((st, i) => (
              <li key={st.title} className="border-t-2 border-brand-600 pt-5">
                <span className="font-heading text-5xl font-extrabold leading-none text-brand-600">{i + 1}</span>
                <h3 className="mt-4 text-xl font-bold tracking-[-0.01em]">{st.title}</h3>
                <p className="mt-2 text-slate-600">{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaPanel title="Have a tender or a plant in mind?" text="Send us the scope, capacity and location, and we will tell you how we can help." />
    </>
  );
};

export default Services;
