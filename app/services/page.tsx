import type { Metadata } from "next";
import {
  Wrench,
  Activity,
  FileCode,
  ShoppingCart,
  Building2,
  PackageCheck,
  Eye,
  Briefcase,
  Hammer,
  Cpu,
  Rocket,
  LifeBuoy,
  FileText,
  SearchCheck,
  FlaskConical,
  PenTool,
  ScanSearch,
  LayoutDashboard,
  ShieldCheck,
  Construction,
  RefreshCw,
  FileCog,
  Settings,
  Users,
  ArchiveRestore,
  Leaf,
  Shield,
  Zap,
} from "lucide-react";

import PageHero from "@/components/PageHero";
import CtaPanel from "@/components/CtaPanel";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Services", description: "Water treatment plants, sewage treatment plants, purifiers, filtration and maintenance services." };

const Services = () => {
  const mainServices = [
    {
      title: "Mechanical Design",
      description:
        "Custom mechanical solutions for treatment plants, ensuring durability and ease of maintenance.",
      icon: Wrench,
    },
    {
      title: "Electricity & Instrumentation Design",
      description:
        "Complete electrical layout and automation system design tailored for efficient plant operations.",
      icon: Activity,
    },
    {
      title: "Basic / Detailed Engineering",
      description:
        "From initial concept to full-scale execution with accurate drawings and technical specs.",
      icon: FileCode,
    },
    {
      title: "Procurement",
      description:
        "Reliable sourcing of quality components and equipment from trusted manufacturers.",
      icon: ShoppingCart,
    },
    {
      title: "BOT (O) Projects",
      description:
        "Build-Operate-Transfer projects for infrastructure development and management.",
      icon: Building2,
    },
    {
      title: "Equipment Supply",
      description:
        "Manufacture and supply of reliable water treatment components.",
      icon: PackageCheck,
    },
    {
      title: "Site Supervision",
      description:
        "Professional monitoring for installation and commissioning of treatment plants.",
      icon: Eye,
    },
    {
      title: "General Contracting",
      description:
        "Comprehensive turnkey solutions for civil, mechanical, and electrical works.",
      icon: Briefcase,
    },
    {
      title: "Construction & Erection",
      description:
        "Execution of infrastructure and system erection as per project specifications.",
      icon: Hammer,
    },
    {
      title: "Electricity, Instrumentation & Control",
      description:
        "Automation systems using PLC/SCADA with real-time data monitoring.",
      icon: Cpu,
    },
    {
      title: "Start-up & Commissioning",
      description:
        "Testing and fine-tuning of water systems for optimal performance.",
      icon: Rocket,
    },
    {
      title: "Operation & Maintenance",
      description:
        "Long-term system operation contracts ensuring performance and compliance.",
      icon: LifeBuoy,
    },
    {
      title: "Project Development",
      description:
        "Feasibility studies and technical planning from design to deployment.",
      icon: FileText,
    },
    {
      title: "Water Management Surveys",
      description:
        "Comprehensive analysis of water sources, usage, and conservation strategies.",
      icon: SearchCheck,
    },
    {
      title: "R&D, Treatability & Pilot Plant Studies",
      description:
        "Pilot-scale testing to validate and optimize treatment processes.",
      icon: FlaskConical,
    },
    {
      title: "Design & Engineering",
      description:
        "Precise system layout considering site constraints and requirements.",
      icon: PenTool,
    },
    {
      title: "Plant & Process Audits",
      description:
        "Detailed inspections to assess system efficiency and compliance.",
      icon: ScanSearch,
    },
    {
      title: "Project Management",
      description:
        "Coordinated delivery of engineering projects on-time and within budget.",
      icon: LayoutDashboard,
    },
    {
      title: "Inspection",
      description:
        "Thorough examination and testing for quality and safety standards.",
      icon: ShieldCheck,
    },
    {
      title: "Erection & Commissioning",
      description:
        "Installation, integration, and commissioning of treatment equipment.",
      icon: Construction,
    },
    {
      title: "Upgradation & Automation of Plant",
      description:
        "Modernizing systems with automation and energy-efficient technologies.",
      icon: RefreshCw,
    },
    {
      title: "O&M Contracts",
      description:
        "Maintenance and service-level agreements for plant performance.",
      icon: FileCog,
    },
    {
      title: "Build-Own-Operate-Maintain/Transfer (BOO/T) Projects",
      description:
        "Sustainable infrastructure models under long-term private management.",
      icon: Settings,
    },
    {
      title: "Operator Training",
      description: "Skill development programs for plant operators and staff.",
      icon: Users,
    },
    {
      title: "Supply of Fabricated Components",
      description:
        "Manufacture and delivery of custom-built mechanical components.",
      icon: ArchiveRestore,
    },
    {
      title: "Environmental Management Systems & ISO 14000 Consultancy",
      description:
        "Support for achieving ISO 14000 certification and EMS best practices.",
      icon: Leaf,
    },
  ];

  const groups = [
    { name: "Engineering & Design", tone: "bg-[#e1eafa]", titles: ["Mechanical Design", "Electricity & Instrumentation Design", "Basic / Detailed Engineering", "Design & Engineering", "Project Development"] },
    { name: "Supply & Construction", tone: "bg-[#d9f2f5]", titles: ["Procurement", "Equipment Supply", "Supply of Fabricated Components", "General Contracting", "Construction & Erection", "Erection & Commissioning", "Site Supervision", "Project Management"] },
    { name: "Operation & Support", tone: "bg-[#fff1bf]", titles: ["Start-up & Commissioning", "Operation & Maintenance", "O&M Contracts", "Operator Training", "Upgradation & Automation of Plant", "Electricity, Instrumentation & Control", "Inspection"] },
    { name: "Projects, Studies & Consultancy", tone: "bg-lav", titles: ["BOT (O) Projects", "Build-Own-Operate-Maintain/Transfer (BOO/T) Projects", "Water Management Surveys", "R&D, Treatability & Pilot Plant Studies", "Plant & Process Audits", "Environmental Management Systems & ISO 14000 Consultancy"] },
  ];

  const additionalServices = [
    {
      icon: Settings,
      title: "System Design & Engineering",
      description:
        "Custom water treatment system design tailored to your specific requirements and site conditions.",
    },
    {
      icon: Wrench,
      title: "Installation & Commissioning",
      description:
        "Professional installation and commissioning services ensuring optimal system performance.",
    },
    {
      icon: Shield,
      title: "Maintenance & Support",
      description:
        "24/7 maintenance support and regular servicing to keep your systems running at peak efficiency.",
    },
    {
      icon: Zap,
      title: "System Upgrades",
      description:
        "Modernization and upgrade services to improve efficiency and extend system lifespan.",
    },
  ];

  const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const steps = [
    { title: "Consultation & Assessment", text: "We analyze your water quality, usage requirements, and site conditions to design the perfect solution." },
    { title: "Design & Installation", text: "Our expert team designs, manufactures, and installs your water treatment system with precision." },
    { title: "Support & Maintenance", text: "We provide ongoing maintenance, monitoring, and support to ensure optimal system performance." },
  ];

  return (
    <>
      <PageHero title="Our Services" image="/images/stock/19517566.webp" subtitle="Comprehensive water treatment solutions designed to meet your specific needs, from residential purifiers to large-scale industrial systems." />

      <nav aria-label="Service groups" className="sticky top-[68px] z-40 border-b border-slate-200 bg-chalk/95 backdrop-blur">
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 py-3">
          {groups.map((g) => (
            <li key={g.name} className="shrink-0">
              <a href={`#${slug(g.name)}`} className="block rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold transition-colors hover:border-brand-600 hover:text-brand-600">{g.name}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Core Services</h2>
          <p className="mt-3 max-w-[52ch] text-lg text-ink/75">Our comprehensive range of water treatment solutions covers every aspect of water purification and management.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:gap-5">
          {groups.map((g) => (
            <section key={g.name} id={slug(g.name)} aria-labelledby={`${slug(g.name)}-h`} className={`scroll-mt-36 rounded-[2rem] p-6 md:p-10 ${g.tone}`}>
              <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
                <div className="lg:sticky lg:top-40 lg:self-start">
                  <h3 id={`${slug(g.name)}-h`} className="text-3xl font-bold tracking-[-0.03em] text-balance">{g.name}</h3>
                  <p className="mt-2 text-ink/70">{g.titles.length} services</p>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {mainServices.filter((x) => g.titles.includes(x.title)).map((service) => (
                    <li key={service.title} className="rounded-2xl bg-white p-5">
                      <span aria-hidden className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-600"><service.icon className="size-5" /></span>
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

      <section aria-labelledby="additional-h" className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <Reveal>
          <h2 id="additional-h" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Additional Services</h2>
          <p className="mt-3 max-w-[52ch] text-lg text-ink/75">Comprehensive support services to ensure your water treatment systems operate at peak performance throughout their lifecycle.</p>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {additionalServices.map((service, i) => (
            <li key={service.title}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6">
                  <span aria-hidden className="grid size-14 place-items-center rounded-2xl bg-brand-600 text-white"><service.icon className="size-7" strokeWidth={1.75} /></span>
                  <h3 className="mt-6 text-xl font-bold tracking-[-0.01em]">{service.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{service.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="process-h" className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 md:p-12">
          <h2 id="process-h" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Our Process</h2>
          <p className="mt-3 max-w-[52ch] text-lg text-ink/75">From initial consultation to ongoing support, we follow a proven process that ensures successful project delivery every time.</p>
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

      <CtaPanel title="Ready to Get Started?" text="Contact us today for a free consultation and let us help you find the perfect water treatment solution for your needs." />
    </>
  );
};

export default Services;
