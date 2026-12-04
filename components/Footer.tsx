import Link from "next/link";
import { Droplets, Phone, Mail, MapPin } from "lucide-react";
import { ALL_LINKS } from "@/lib/nav";
import { SITE } from "@/lib/site";
import Wave from "./Wave";

const services = ["Water Treatment Plants", "Sewage Treatment Plants", "Water Purifiers", "Filtration Systems", "Maintenance & Support"];

export default function Footer() {
  return (
    <footer className="mt-8">
      <Wave className="text-brand-950" flip />
      <div className="text-brand-100 bg-brand-950 -mt-px">
        <div className="px-4 pt-8 pb-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="grid w-10 h-10 text-white rounded-xl place-items-center bg-gradient-to-br from-brand-500 to-accent-500"><Droplets className="w-5 h-5" aria-hidden /></span>
                <div>
                  <p className="text-lg font-extrabold text-white">{SITE.short}</p>
                  <p className="text-sm text-brand-300">Pvt Ltd</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-brand-200">
                Leading provider of water treatment solutions, sewage treatment plants, and water purification systems. Committed to delivering clean, safe water for communities and industries.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-sm font-bold tracking-wide text-white">Quick Links</h2>
              <ul className="space-y-2 text-sm">
                {ALL_LINKS.filter((l) => l.href !== "/").map((i) => (
                  <li key={i.href}><Link href={i.href} className="transition-colors text-brand-200 hover:text-accent-400">{i.name}</Link></li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-sm font-bold tracking-wide text-white">Our Services</h2>
              <ul className="space-y-2 text-sm text-brand-200">
                {services.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-sm font-bold tracking-wide text-white">Contact Info</h2>
              <div className="space-y-3 text-sm text-brand-200">
                {SITE.phone.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-accent-400"><Phone className="w-4 h-4 text-accent-400" aria-hidden />{p}</a>
                ))}
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-accent-400"><Mail className="w-4 h-4 text-accent-400" aria-hidden />{SITE.email}</a>
                <p className="flex items-start gap-3"><MapPin className="w-4 h-4 mt-0.5 text-accent-400 shrink-0" aria-hidden />{SITE.address}</p>
              </div>
            </div>
          </div>
          <p className="pt-8 mt-10 text-sm border-t text-brand-300 border-white/10">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
