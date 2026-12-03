"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Droplets, Phone } from "lucide-react";
import { NAV } from "@/lib/nav";
import { SITE } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur-md">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="p-2 text-white rounded-xl bg-gradient-to-br from-brand-700 to-accent-500">
              <Droplets className="w-6 h-6" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-base font-semibold text-slate-900">{SITE.short}</span>
              <span className="block text-xs text-slate-500">Pvt Ltd</span>
            </span>
          </Link>

          <nav className="hidden gap-1 text-sm font-medium xl:flex" aria-label="Main">
            {NAV.map((i) => (
              <Link key={i.href} href={i.href} aria-current={active(i.href) ? "page" : undefined}
                className={`px-3 py-2 whitespace-nowrap rounded-full transition-colors ${active(i.href) ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:text-brand-700 hover:bg-slate-50"}`}>
                {i.name}
              </Link>
            ))}
          </nav>

          <div className="items-center hidden gap-3 xl:flex">
            <a href={`tel:${SITE.phone[0].replace(/\s/g, "")}`} className="flex items-center gap-2 text-sm font-medium whitespace-nowrap text-slate-700 hover:text-brand-700">
              <Phone className="w-4 h-4" aria-hidden /> {SITE.phone[0]}
            </a>
            <Link href="/quote" className="px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white rounded-full bg-brand-700 hover:bg-brand-800">Request a Quote</Link>
          </div>

          <button className="p-2 rounded-md xl:hidden hover:bg-slate-100" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {open && (
          <nav id="mobile-nav" className="flex flex-col gap-1 pb-4 border-t border-slate-200 xl:hidden" aria-label="Mobile">
            {NAV.concat([{ name: "Contact", href: "/contact" }]).map((i) => (
              <Link key={i.href} href={i.href} onClick={() => setOpen(false)}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium ${active(i.href) ? "bg-brand-50 text-brand-700" : "text-slate-700 hover:bg-slate-50"}`}>
                {i.name}
              </Link>
            ))}
            <Link href="/quote" onClick={() => setOpen(false)} className="px-4 py-3 mt-2 text-sm font-semibold text-center text-white rounded-full bg-brand-700">Request a Quote</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
