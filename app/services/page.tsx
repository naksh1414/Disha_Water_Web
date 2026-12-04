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

import Card from "@/components/Card";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import Link from "next/link";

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

  return (
    <div>
      {/* Hero Section */}
      <PageHero title={"Our Services"} subtitle={`Comprehensive water treatment solutions designed to meet your specific needs, from residential purifiers to large-scale industrial systems.`} />

      {/* Main Services */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-12">
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Core Services
            </h2>
            <p className="max-w-2xl text-lg text-slate-600">
              Our comprehensive range of water treatment solutions covers every
              aspect of water purification and management.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 md:gap-5">
            {groups.map((g) => (
              <section key={g.name} aria-label={g.name} className={`rounded-3xl p-7 md:p-9 ${g.tone}`}>
                <h3 className="text-2xl font-bold tracking-[-0.02em]">{g.name}</h3>
                <ul className="mt-5 divide-y divide-ink/10">
                  {mainServices.filter((x) => g.titles.includes(x.title)).map((service) => (
                    <li key={service.title} className="flex gap-4 py-4">
                      <span aria-hidden className="grid bg-white rounded-xl size-10 shrink-0 place-items-center text-brand-600"><service.icon className="size-5" /></span>
                      <div>
                        <h4 className="font-semibold leading-snug">{service.title}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-ink/70">{service.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-12">
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Additional Services
            </h2>
            <p className="max-w-2xl text-lg text-slate-600">
              Comprehensive support services to ensure your water treatment
              systems operate at peak performance throughout their lifecycle.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {additionalServices.map((service, index) => (
              <Card key={index} hover className="flex gap-5 p-7">
                <span className="grid w-12 h-12 text-white rounded-xl shrink-0 place-items-center bg-brand-600"><service.icon className="w-6 h-6" aria-hidden /></span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-ink">{service.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-slate-600">{service.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-12">
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Our Process
            </h2>
            <p className="max-w-2xl text-lg text-slate-600">
              From initial consultation to ongoing support, we follow a proven
              process that ensures successful project delivery every time.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <span className="block mb-3 text-5xl font-semibold tracking-tight text-brand-600">1</span>
              <h3 className="mb-3 text-xl font-semibold text-ink">
                Consultation & Assessment
              </h3>
              <p className="text-slate-600">
                We analyze your water quality, usage requirements, and site
                conditions to design the perfect solution.
              </p>
            </div>
            <div>
              <span className="block mb-3 text-5xl font-semibold tracking-tight text-brand-600">2</span>
              <h3 className="mb-3 text-xl font-semibold text-ink">
                Design & Installation
              </h3>
              <p className="text-slate-600">
                Our expert team designs, manufactures, and installs your water
                treatment system with precision.
              </p>
            </div>
            <div>
              <span className="block mb-3 text-5xl font-semibold tracking-tight text-brand-600">3</span>
              <h3 className="mb-3 text-xl font-semibold text-ink">
                Support & Maintenance
              </h3>
              <p className="text-slate-600">
                We provide ongoing maintenance, monitoring, and support to
                ensure optimal system performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 text-white lg:py-24 bg-band">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl">
            Ready to Get Started?
          </h2>
          <p className="max-w-2xl mb-8 text-xl text-brand-100">
            Contact us today for a free consultation and let us help you find
            the perfect water treatment solution for your needs.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href="/contact"
                variant="light" size="lg"
              >
                Get Free Quote
              </Button>
            <Button href="/previous-works"
                variant="glass" size="lg"
              >
                View Our Work
              </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
