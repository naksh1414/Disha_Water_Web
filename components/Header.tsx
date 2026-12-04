"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, Droplets } from "lucide-react";
import { NAV_GROUPS } from "@/lib/nav";
import { SITE } from "@/lib/site";
import Button from "./Button";

type Item = { name: string; href: string };

// Opens on click or keyboard; closes on outside click, Escape, or choosing a link.
function Dropdown({ name, items, isActive, pathname }: { name: string; items: Item[]; isActive: boolean; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const out = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", out);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", out); document.removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}
        className={`flex items-center gap-1 py-3 text-base font-medium whitespace-nowrap transition-colors hover:text-brand-600 ${isActive ? "font-semibold text-brand-600" : ""}`}>
        {name}
        <ChevronDown aria-hidden className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 pt-1">
          <ul className="p-2 bg-white border shadow-lg rounded-2xl border-slate-200 shadow-ink/10">
            {items.map((i) => (
              <li key={i.href}>
                <Link href={i.href} onClick={() => setOpen(false)} aria-current={pathname.startsWith(i.href) ? "page" : undefined}
                  className="block px-3 py-2 text-[15px] font-medium rounded-xl hover:bg-brand-50 hover:text-brand-600 aria-[current=page]:text-brand-600 aria-[current=page]:font-semibold">
                  {i.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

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

          <nav className="hidden gap-8 lg:flex" aria-label="Main">
            {NAV_GROUPS.map((g) =>
              g.items ? (
                <Dropdown key={g.name} name={g.name} items={g.items} pathname={pathname} isActive={g.items.some((i) => active(i.href))} />
              ) : (
                <Link key={g.name} href={g.href!} aria-current={active(g.href!) ? "page" : undefined} className={link}>{g.name}</Link>
              ),
            )}
          </nav>

          <div className="hidden lg:block"><Button href="/quote">Request a Quote</Button></div>

          <button className="p-2 -mr-2 rounded-lg lg:hidden hover:bg-slate-100" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {open && (
          <nav id="mobile-nav" className="flex flex-col pb-4 lg:hidden" aria-label="Mobile">
            {NAV_GROUPS.map((g) =>
              g.items ? (
                <details key={g.name} className="border-b group border-slate-200" open={g.items.some((i) => active(i.href))}>
                  <summary className={`${link} flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden`}>
                    {g.name}
                    <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="pb-2 pl-3">
                    {g.items.map((i) => (
                      <li key={i.href}>
                        <Link href={i.href} onClick={() => setOpen(false)} aria-current={active(i.href) ? "page" : undefined} className={`${link} block !py-2.5 !text-[15px]`}>{i.name}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Link key={g.name} href={g.href!} onClick={() => setOpen(false)} aria-current={active(g.href!) ? "page" : undefined} className={`${link} border-b border-slate-200`}>{g.name}</Link>
              ),
            )}
            <Link href="/contact" onClick={() => setOpen(false)} aria-current={active("/contact") ? "page" : undefined} className={`${link} border-b border-slate-200`}>Contact</Link>
            <Button href="/quote" className="mt-4">Request a Quote</Button>
          </nav>
        )}
      </div>
    </header>
  );
}
