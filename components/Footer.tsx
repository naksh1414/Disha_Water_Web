import Link from "next/link";
import { Droplets, Phone, Mail, MapPin } from "lucide-react";
import { ALL_LINKS } from "@/lib/nav";
import { SITE } from "@/lib/site";
import { getSettings } from "@/lib/content/store";

const services = ["Water Treatment Plants", "Sewage Treatment Plants", "Water Purifiers", "Filtration Systems", "Maintenance & Support"];
const link = "w-fit text-slate-600 transition-colors hover:text-brand-600";

export default async function Footer() {
  const settings = await getSettings();
  return (
    <footer className="bg-white">
      <div aria-hidden className="drift h-1 bg-gradient-to-r from-brand-600 via-aqua to-sun" />
      <div className="grid gap-10 px-5 pt-14 pb-8 mx-auto max-w-6xl md:grid-cols-[6fr_3fr_3fr] md:pt-16">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="grid text-white size-10 rounded-xl place-items-center bg-brand-600"><Droplets className="size-5" aria-hidden /></span>
            <span className="font-heading text-lg font-extrabold tracking-tight">{SITE.short}</span>
          </Link>
          <p className="mt-6 max-w-[26ch] font-heading text-2xl font-bold leading-snug tracking-[-0.02em] text-balance">Clean water for homes, industry and cities.</p>
          <div className="mt-6 space-y-2.5 text-sm text-slate-600">
            {settings.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-brand-600"><Phone className="size-4 text-brand-600" aria-hidden />{p}</a>
            ))}
            <a href={`mailto:${settings.email}`} className="flex items-center gap-3 hover:text-brand-600"><Mail className="size-4 text-brand-600" aria-hidden />{settings.email}</a>
            <p className="flex items-start gap-3"><MapPin className="size-4 mt-0.5 text-brand-600 shrink-0" aria-hidden />{settings.address}</p>
          </div>
        </div>
        <nav aria-label="Footer" className="grid content-start gap-3">
          <p className="font-semibold">Explore</p>
          {ALL_LINKS.filter((l) => l.href !== "/").map((i) => (
            <Link key={i.href} href={i.href} className={link}>{i.name}</Link>
          ))}
        </nav>
        <div className="grid content-start gap-3">
          <p className="font-semibold">Our Services</p>
          {services.map((s) => <p key={s} className="text-slate-600">{s}</p>)}
        </div>
        <p className="pt-6 text-sm border-t border-slate-200 text-slate-500 md:col-span-3">&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
