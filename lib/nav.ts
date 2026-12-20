import { Waves, Package, Factory, ListChecks, Building2, Target, HelpCircle, Award, type LucideIcon } from "lucide-react";

const services = { name: "Services", href: "/services", icon: Waves, desc: "Design, supply, installation and maintenance" };
const products = { name: "Products", href: "/products", icon: Package, desc: "Screens, clarifiers, filters, membranes, softeners" };
const industries = { name: "Industries", href: "/industries", icon: Factory, desc: "Residential, commercial, industrial, municipal" };
const process = { name: "Process", href: "/process", icon: ListChecks, desc: "From site assessment to support" };
const works = { name: "Previous Works", href: "/previous-works" };
const experience = { name: "Experience", href: "/experience", icon: Award, desc: "Client certificates for work we have delivered" };
const videos = { name: "Videos", href: "/videos" };
const about = { name: "About", href: "/about", icon: Building2, desc: "Our story and values" };
const mission = { name: "Mission & Vision", href: "/mission-vision", icon: Target, desc: "Our purpose and direction" };
const faq = { name: "FAQ", href: "/faq", icon: HelpCircle, desc: "Quick answers to common questions" };

export type NavItem = { name: string; href: string; icon?: LucideIcon; desc?: string };

// desktop header: groups open one shared panel that lists every group with its options
export const NAV_GROUPS: { name: string; items: NavItem[] }[] = [
  { name: "Solutions", items: [services, products, industries, process] },
  { name: "Company", items: [about, mission, faq] },
];
export const NAV_LINKS: NavItem[] = [works, experience];

export const ALL_LINKS = [
  { name: "Home", href: "/" },
  services, products, industries, process, works, experience, videos, about, mission, faq,
  { name: "Contact", href: "/contact" },
];
export const ROUTES = [
  "/", "/about", "/mission-vision", "/services", "/products", "/previous-works", "/experience", "/videos",
  "/contact", "/industries", "/process", "/faq", "/quote",
];
