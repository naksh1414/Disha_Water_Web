"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Droplets } from "lucide-react";
import { NAV, ALL_LINKS } from "@/lib/nav";
import { SITE } from "@/lib/site";
import Button from "./Button";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const link = "py-3 text-base font-medium whitespace-nowrap transition-colors hover:text-brand-600 aria-[current=page]:font-semibold aria-[current=page]:text-brand-600";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-chalk/95 backdrop-blur">
      <div className="px-5 mx-auto max-w-6xl">
        <div className="flex items-center justify-between h-[68px]">
          <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
            <span className="grid text-white transition-transform size-10 rounded-xl place-items-center bg-brand-600 group-hover:-rotate-3"><Droplets className="size-5" aria-hidden /></span>
            <span className="font-heading text-lg font-extrabold leading-none tracking-tight">{SITE.short}</span>
          </Link>

          <nav className="hidden gap-7 lg:flex" aria-label="Main">
            {NAV.map((i) => (
              <Link key={i.href} href={i.href} aria-current={active(i.href) ? "page" : undefined} className={link}>{i.name}</Link>
            ))}
            <Link href="/contact" aria-current={active("/contact") ? "page" : undefined} className={link}>Contact</Link>
          </nav>

          <div className="hidden lg:block"><Button href="/quote">Request a Quote</Button></div>

          <button className="p-2 -mr-2 rounded-lg lg:hidden hover:bg-slate-100" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {open && (
          <nav id="mobile-nav" className="flex flex-col pb-4 lg:hidden" aria-label="Mobile">
            {ALL_LINKS.map((i) => (
              <Link key={i.href} href={i.href} onClick={() => setOpen(false)} aria-current={active(i.href) ? "page" : undefined}
                className={`${link} border-b border-slate-200`}>{i.name}</Link>
            ))}
            <Button href="/quote" className="mt-4">Request a Quote</Button>
          </nav>
        )}
      </div>
    </header>
  );
}
