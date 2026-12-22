import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { NAV_GROUPS, NAV_LAST, NAV_LINKS } from "@/lib/nav";
import { SITE } from "@/lib/site";
import { getSettings, getSolutions } from "@/lib/content/store";
import { slug } from "@/lib/content/slug";

const services = ["Water Treatment Plants", "Sewage Treatment Plants", "Water Purifiers", "Filtration Systems", "Maintenance & Support"];
// Same groups as the header menu; Industries and Products go under Leadership, and Solutions is built from the admin-managed list.
const groups = NAV_GROUPS.map((g) => (g.name === "Leadership" ? { ...g, items: [...[...NAV_LINKS, ...NAV_LAST].filter((l) => l.href !== "/solutions"), ...g.items] } : g));
const link = "w-fit text-slate-600 transition-colors hover:text-brand-600";

export default async function Footer() {
  const [settings, solutions] = await Promise.all([getSettings(), getSolutions()]);
  const columns = [{ name: "Solutions", items: [{ name: "All Solutions", href: "/solutions" }, ...solutions.map((x) => ({ name: x.title, href: `/solutions/${slug(x.title)}` }))] }, ...groups];
  return (
    <footer className="bg-white">
      <div aria-hidden className="drift h-1 bg-gradient-to-r from-brand-600 via-aqua to-sun" />
      <div className="grid gap-10 px-5 pt-14 pb-8 mx-auto max-w-6xl sm:grid-cols-2 md:grid-cols-12 md:pt-16">
        <div className="sm:col-span-2 md:col-span-3">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image src="/logo.png" alt={SITE.name} width={220} height={120} className="h-28 w-auto" />
          </Link>
          <p className="mt-6 max-w-[26ch] font-heading text-2xl font-bold leading-snug tracking-[-0.02em] text-balance">Clean water for homes, industry and cities.</p>
        </div>
        {columns.map((g) => (
          <nav key={g.name} aria-label={g.name} className="grid content-start gap-3 md:col-span-2">
            <p className="font-semibold">{g.name}</p>
            {g.items.map((i) => <Link key={i.href} href={i.href} className={link}>{i.name}</Link>)}
          </nav>
        ))}
        <div className="grid content-start gap-3 md:col-span-3">
          <p className="font-semibold">Our Services</p>
          {services.map((s) => <p key={s} className="text-slate-600">{s}</p>)}
        </div>
        <div className="grid gap-4 pt-8 text-sm border-t border-slate-200 text-slate-600 sm:grid-cols-3 sm:col-span-2 md:col-span-12">
          <div className="grid content-start gap-2.5">
            {settings.phones.slice(0, 1).map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-brand-600"><Phone className="size-4 text-brand-600" aria-hidden />{p}</a>
            ))}
          </div>
          <a href={`mailto:${settings.email}`} className="flex items-start gap-3 hover:text-brand-600"><Mail className="size-4 mt-0.5 text-brand-600 shrink-0" aria-hidden /><span className="break-all">{settings.email}</span></a>
          <p className="flex items-start gap-3"><MapPin className="size-4 mt-0.5 text-brand-600 shrink-0" aria-hidden />{settings.address}</p>
        </div>
        <p className="pt-6 text-sm border-t border-slate-200 text-slate-500 sm:col-span-2 md:col-span-12">&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
