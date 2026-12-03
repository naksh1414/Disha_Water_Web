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
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <span className="grid w-8 h-8 text-white rounded-lg place-items-center bg-brand-600"><Droplets className="w-4 h-4" aria-hidden /></span>
            <span className="text-[15px] font-semibold tracking-tight text-ink">{SITE.short}</span>
          </Link>

          <nav className="hidden gap-1 text-sm lg:flex" aria-label="Main">
            {NAV.map((i) => (
              <Link key={i.href} href={i.href} aria-current={active(i.href) ? "page" : undefined}
                className={`px-3 py-2 rounded-full whitespace-nowrap transition-colors ${active(i.href) ? "text-ink font-medium bg-zinc-100" : "text-zinc-600 hover:text-ink"}`}>
                {i.name}
              </Link>
            ))}
          </nav>

          <div className="items-center hidden gap-2 lg:flex">
            <Link href="/contact" className="px-4 py-2 text-sm text-zinc-700 hover:text-ink">Contact</Link>
            <Link href="/quote" className="px-5 py-2.5 text-sm font-medium text-white rounded-full whitespace-nowrap bg-ink hover:bg-brand-700 transition-colors">Request a Quote</Link>
          </div>

          <button className="p-2 -mr-2 rounded-md lg:hidden hover:bg-zinc-100" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {open && (
          <nav id="mobile-nav" className="flex flex-col pb-4 lg:hidden" aria-label="Mobile">
            {ALL_LINKS.map((i) => (
              <Link key={i.href} href={i.href} onClick={() => setOpen(false)}
                className={`px-2 py-3 text-base border-b border-zinc-100 ${active(i.href) ? "text-brand-700 font-medium" : "text-zinc-700"}`}>
                {i.name}
              </Link>
            ))}
            <Link href="/quote" onClick={() => setOpen(false)} className="px-4 py-3 mt-4 text-sm font-medium text-center text-white rounded-full bg-ink">Request a Quote</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
