const services = { name: "Services", href: "/services" };
const products = { name: "Products", href: "/products" };
const industries = { name: "Industries", href: "/industries" };
const process = { name: "Process", href: "/process" };
const works = { name: "Previous Works", href: "/previous-works" };
const about = { name: "About", href: "/about" };
const mission = { name: "Mission & Vision", href: "/mission-vision" };
const faq = { name: "FAQ", href: "/faq" };

// desktop header: a group has `items`, a plain link has `href`
export const NAV_GROUPS: { name: string; href?: string; items?: { name: string; href: string }[] }[] = [
  { name: "Solutions", items: [services, products, industries, process] },
  works,
  { name: "Company", items: [about, mission, faq] },
];

export const ALL_LINKS = [
  { name: "Home", href: "/" },
  services, products, industries, process, works, about, mission, faq,
  { name: "Contact", href: "/contact" },
];
export const ROUTES = [
  "/", "/about", "/mission-vision", "/services", "/products", "/previous-works",
  "/contact", "/industries", "/process", "/faq", "/quote",
];
