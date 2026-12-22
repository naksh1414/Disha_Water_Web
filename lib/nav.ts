import { Briefcase, Video, LayoutGrid, Leaf, Lightbulb, Newspaper, Download, Phone, Waves, Package, Factory, ListChecks, Building2, Target, HelpCircle, Award, type LucideIcon } from "lucide-react";

export type NavItem = { name: string; href: string; icon?: LucideIcon; desc?: string };

const services = { name: "Cleaner Water (Services)", href: "/services", icon: Waves, desc: "Design, supply and maintenance" };
const solutions = { name: "Solutions", href: "/solutions", icon: LayoutGrid, desc: "Industrial and municipal treatment plants" };
const products = { name: "Products", href: "/products", icon: Package, desc: "Screens, clarifiers, filters, membranes, softeners" };
const industries = { name: "Industries", href: "/industries", icon: Factory, desc: "Residential, commercial, industrial, municipal" };
const process = { name: "Process", href: "/process", icon: ListChecks, desc: "Site assessment to support" };
const works = { name: "Previous Works", href: "/previous-works", icon: Briefcase, desc: "Projects we have delivered" };
const experience = { name: "Achievements", href: "/achievements", icon: Award, desc: "Client certificates" };
const sustain = { name: "Sustainability", href: "/leadership/sustainability", icon: Leaf, desc: "Protecting nature" };
const innovation = { name: "Innovation", href: "/leadership/innovation", icon: Lightbulb, desc: "Engineering that keeps improving" };
const news = { name: "News & Updates", href: "/company/news", icon: Newspaper, desc: "Announcements and updates" };
const downloads = { name: "Downloads", href: "/company/downloads", icon: Download, desc: "Certificates and documents" };
const contact = { name: "Contact", href: "/contact", icon: Phone, desc: "Phone, email and location" };
const videos = { name: "Videos", href: "/videos", icon: Video, desc: "Our plants and work on video" };
const about = { name: "About", href: "/about", icon: Building2, desc: "Our story and values" };
const mission = { name: "Mission & Vision", href: "/mission-vision", icon: Target, desc: "Our purpose and direction" };
const faq = { name: "FAQ", href: "/faq", icon: HelpCircle, desc: "Quick answers" };


// desktop header: groups open one shared panel that lists every group with its options
export const NAV_GROUPS: { name: string; items: NavItem[] }[] = [
  { name: "Leadership", items: [experience, works, process, sustain, innovation] },
  { name: "Company", items: [about, mission, videos, news, downloads, faq, contact] },
];
// header order: NAV_LINKS, then the dropdown groups, then NAV_LAST
export const NAV_LINKS: NavItem[] = [solutions, products];
export const NAV_LAST: NavItem[] = [industries];

export const ALL_LINKS = [
  { name: "Home", href: "/" },
  solutions, services, products, industries, process, works, experience, sustain, innovation, videos, about, mission, news, downloads, faq, contact,
];
export const ROUTES = ["/", "/quote", ...ALL_LINKS.map((l) => l.href).filter((h) => h !== "/")];
