"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Droplets } from "lucide-react";
import { NAV, ALL_LINKS } from "@/lib/nav";
import { SITE } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-white/85 backdrop-blur-lg">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px]">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid w-10 h-10 text-white shadow-md rounded-xl place-items-center bg-gradient-to-br from-brand-600 to-accent-500 shadow-brand-600/30"><Droplets className="w-5 h-5" aria-hidden /></span>
            <span className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight text-brand-900">{SITE.short}</span>
              <span className="block text-[11px] font-medium text-slate-500">Pvt Ltd</span>
            </span>
          </Link>

          <nav className="hidden gap-1 text-sm font-semibold lg:flex" aria-label="Main">
            {NAV.map((i) => (
              <Link key={i.href} href={i.href} aria-current={active(i.href) ? "page" : undefined}
                className={`px-3.5 py-2 rounded-full whitespace-nowrap transition-colors ${active(i.href) ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:text-brand-700 hover:bg-brand-50/70"}`}>
                {i.name}
              </Link>
            ))}
          </nav>

          <div className="items-center hidden gap-2 lg:flex">
            <Link href="/contact" className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-brand-700">Contact</Link>
            <Link href="/quote" className="px-5 py-2.5 text-sm font-semibold text-white rounded-full whitespace-nowrap bg-gradient-to-r from-brand-600 to-accent-500 shadow-md shadow-brand-600/25 hover:shadow-lg transition-shadow">Request a Quote</Link>
          </div>

          <button className="p-2 -mr-2 rounded-lg lg:hidden hover:bg-brand-50" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {open && (
          <nav id="mobile-nav" className="flex flex-col pb-4 lg:hidden" aria-label="Mobile">
            {ALL_LINKS.map((i) => (
              <Link key={i.href} href={i.href} onClick={() => setOpen(false)}
                className={`px-2 py-3 text-base font-medium border-b border-brand-100 ${active(i.href) ? "text-brand-700" : "text-slate-700"}`}>
                {i.name}
              </Link>
            ))}
            <Link href="/quote" onClick={() => setOpen(false)} className="px-4 py-3 mt-4 text-sm font-semibold text-center text-white rounded-full bg-gradient-to-r from-brand-600 to-accent-500">Request a Quote</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
