import Link from "next/link";
import { Droplets, Phone, Mail, MapPin } from "lucide-react";
import { ALL_LINKS } from "@/lib/nav";
import { SITE } from "@/lib/site";

const services = ["Water Treatment Plants", "Sewage Treatment Plants", "Water Purifiers", "Filtration Systems", "Maintenance & Support"];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-zinc-200 text-zinc-600">
      <div className="px-4 py-14 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="p-2 text-white rounded-lg bg-brand-600"><Droplets className="w-5 h-5" aria-hidden /></span>
              <div>
                <p className="text-lg font-semibold text-ink">{SITE.short}</p>
                <p className="text-sm text-zinc-500">Pvt Ltd</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-zinc-600">
              Leading provider of water treatment solutions, sewage treatment plants, and water purification systems. Committed to delivering clean, safe water for communities and industries.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold text-ink">Quick Links</h2>
            <ul className="space-y-2">
              {ALL_LINKS.filter((l) => l.href !== "/").map((i) => (
                <li key={i.href}><Link href={i.href} className="text-zinc-600 transition-colors hover:text-brand-700">{i.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold text-ink">Our Services</h2>
            <ul className="space-y-2 text-sm text-zinc-600">
              {services.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold text-ink">Contact Info</h2>
            <div className="space-y-3 text-sm text-zinc-600">
              {SITE.phone.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-brand-700"><Phone className="w-4 h-4 text-brand-600" aria-hidden />{p}</a>
              ))}
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-brand-700"><Mail className="w-4 h-4 text-brand-600" aria-hidden />{SITE.email}</a>
              <p className="flex items-start gap-3"><MapPin className="w-4 h-4 mt-0.5 text-brand-600 shrink-0" aria-hidden />{SITE.address}</p>
            </div>
          </div>
        </div>
        <p className="pt-8 mt-10 text-sm border-t text-zinc-500 border-zinc-200">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
