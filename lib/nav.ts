import { Recycle, Leaf, Lightbulb, Newspaper, Download, Briefcase, Waves, Package, Factory, ListChecks, Building2, Target, HelpCircle, Award, type LucideIcon } from "lucide-react";

const services = { name: "Cleaner Water (Services)", href: "/services", icon: Waves, desc: "Design, supply, installation and maintenance" };
const products = { name: "Products", href: "/products", icon: Package, desc: "Screens, clarifiers, filters, membranes, softeners" };
const industries = { name: "Industries", href: "/industries", icon: Factory, desc: "Residential, commercial, industrial, municipal" };
const process = { name: "Process", href: "/process", icon: ListChecks, desc: "From site assessment to support" };
const works = { name: "Previous Works", href: "/previous-works" };
const experience = { name: "Achievements", href: "/achievements", icon: Award, desc: "Client certificates for work we have delivered" };
const waste = { name: "Cleaner Land (Solid Waste)", href: "/solutions/solid-waste-and-land", icon: Recycle, desc: "Waste handling, recycling and land clean-up" };
const sustain = { name: "Sustainability", href: "/leadership/sustainability", icon: Leaf, desc: "Our approach to protecting nature" };
const innovation = { name: "Innovation", href: "/leadership/innovation", icon: Lightbulb, desc: "Engineering that keeps improving" };
const news = { name: "News & Updates", href: "/company/news", icon: Newspaper, desc: "Announcements and project updates" };
const downloads = { name: "Downloads", href: "/company/downloads", icon: Download, desc: "Certificates and documents" };
const career = { name: "Career", href: "/company/career", icon: Briefcase, desc: "Vacancies and life at Disha" };
const contact = { name: "Contact", href: "/contact" };
const videos = { name: "Videos", href: "/videos" };
const about = { name: "About", href: "/about", icon: Building2, desc: "Our story and values" };
const mission = { name: "Mission & Vision", href: "/mission-vision", icon: Target, desc: "Our purpose and direction" };
const faq = { name: "FAQ", href: "/faq", icon: HelpCircle, desc: "Quick answers to common questions" };

export type NavItem = { name: string; href: string; icon?: LucideIcon; desc?: string };

// desktop header: groups open one shared panel that lists every group with its options
export const NAV_GROUPS: { name: string; items: NavItem[] }[] = [
  { name: "Solutions", items: [services, waste, process] },
  { name: "Leadership", items: [experience, works, sustain, innovation] },
  { name: "Company", items: [about, mission, videos, news, downloads, faq, career] },
];
export const NAV_LINKS: NavItem[] = [industries, products, contact];

export const ALL_LINKS = [
  { name: "Home", href: "/" },
  services, waste, products, industries, process, works, experience, sustain, innovation, videos, about, mission, news, downloads, faq, career, contact,
];
export const ROUTES = ["/", "/quote", ...ALL_LINKS.map((l) => l.href).filter((h) => h !== "/")];
