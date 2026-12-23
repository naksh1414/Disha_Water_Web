import { Briefcase, Video, LayoutGrid, Leaf, Phone, Waves, Package, Factory, Building2, HelpCircle, Award, type LucideIcon } from "lucide-react";

export type NavItem = { name: string; href: string; icon?: LucideIcon; desc?: string };

const services = { name: "Services", href: "/services", icon: Waves, desc: "Design, supply and maintenance" };
const solutions = { name: "Solutions", href: "/solutions", icon: LayoutGrid, desc: "Industrial and municipal treatment plants" };
const products = { name: "Products", href: "/products", icon: Package, desc: "Screens, clarifiers, filters, membranes, softeners" };
const industries = { name: "Industries", href: "/industries", icon: Factory, desc: "Pharma, dairy, dyeing, sugar" };
const works = { name: "Previous Works", href: "/previous-works", icon: Briefcase, desc: "Projects we have delivered" };
const experience = { name: "Achievements", href: "/achievements", icon: Award, desc: "Client certificates" };
const nature = { name: "Engineering for Nature", href: "/leadership/engineering-for-nature", icon: Leaf, desc: "Innovation and sustainability" };
const contact = { name: "Contact", href: "/contact", icon: Phone, desc: "Phone, email and location" };
const videos = { name: "Videos", href: "/videos", icon: Video, desc: "Our plants and work on video" };
const about = { name: "About", href: "/about", icon: Building2, desc: "Story, mission and values" };
const faq = { name: "FAQ", href: "/faq", icon: HelpCircle, desc: "Quick answers" };


// desktop header: groups open one shared panel that lists every group with its options
export const NAV_GROUPS: { name: string; items: NavItem[] }[] = [
  { name: "About us", items: [about, videos, faq, contact] },
  { name: "Leadership", items: [experience, works, nature] },
];
// header order: About us, NAV_LINKS (Solutions, Services, Products), Leadership, NAV_LAST (Industries)
export const NAV_LINKS: NavItem[] = [solutions, services, products];
export const NAV_LAST: NavItem[] = [industries];

export const ALL_LINKS = [
  { name: "Home", href: "/" },
  solutions, services, products, industries, works, experience, nature, videos, about, faq, contact,
];
export const ROUTES = ["/", "/quote", ...ALL_LINKS.map((l) => l.href).filter((h) => h !== "/")];
