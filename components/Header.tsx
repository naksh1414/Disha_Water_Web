"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_GROUPS, NAV_LAST, NAV_LINKS } from "@/lib/nav";
import { SITE } from "@/lib/site";
import Button from "./Button";

// One shared panel: opening either group shows every group with its options side by side.
// Opens on hover, click or keyboard; closes on outside click, Escape, or choosing a link.
function MegaMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const out = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", out);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", out); document.removeEventListener("keydown", esc); };
  }, [open]);
  const on = (href: string) => pathname.startsWith(href);
  return (
    <div ref={ref} onMouseLeave={() => setOpen(false)}>
      <div className="flex gap-6">
        {NAV_GROUPS.map((g, i) => (
          <button key={g.name} type="button" aria-expanded={open} aria-controls="mega-panel"
            onMouseEnter={() => { setFocus(i); setOpen(true); }} onClick={() => { setFocus(i); setOpen(!open || focus !== i); }}
            className={`flex items-center gap-1 py-3 text-base 2xl:text-lg font-medium whitespace-nowrap transition-colors hover:text-brand-600 ${open && focus === i ? "text-brand-600" : ""} ${g.items.some((x) => on(x.href)) ? "font-semibold text-brand-600" : ""}`}>
            {g.name}
            <ChevronDown aria-hidden className={`size-4 transition-transform ${open && focus === i ? "rotate-180" : ""}`} />
          </button>
        ))}
      </div>
      {open && (
        <div id="mega-panel" className="absolute inset-x-0 top-14 z-50 mx-auto max-w-4xl px-5 pt-4">
          <div className="grid gap-2 p-3 bg-white border shadow-xl rounded-xl border-slate-200 shadow-ink/10">
            {NAV_GROUPS.map((g, i) => (
              <div key={g.name} className={`rounded-lg p-3 ${i === focus ? "bg-brand-50/60" : ""}`}>
                <p className="px-3 pb-2 text-xs font-bold tracking-wide uppercase text-slate-500">{g.name}</p>
                <ul className="grid grid-cols-3 auto-rows-fr gap-y-1">
                  {g.items.map((it) => (
                    <li key={it.href}>
                      <Link href={it.href} onClick={() => setOpen(false)} aria-current={on(it.href) ? "page" : undefined}
                        className="flex items-start gap-3 px-3 py-2.5 rounded-md group hover:bg-white hover:shadow-sm">
                        {it.icon && <span aria-hidden className="grid mt-0.5 bg-white border rounded-md size-9 shrink-0 place-items-center text-brand-600 border-slate-200 group-hover:border-brand-200"><it.icon className="size-[18px]" /></span>}
                        <span>
                          <span className="block text-[15px] font-semibold leading-snug group-hover:text-brand-600 group-aria-[current=page]:text-brand-600">{it.name}</span>
                          {it.desc && <span className="block mt-0.5 text-[13px] leading-snug text-slate-500">{it.desc}</span>}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const link = "py-3 text-base 2xl:text-lg font-medium whitespace-nowrap transition-colors hover:text-brand-600 aria-[current=page]:font-semibold aria-[current=page]:text-brand-600";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-chalk/95 backdrop-blur">
      <div className="px-5 mx-auto max-w-6xl">
        <div className="flex items-center justify-between h-16 gap-6 xl:gap-10">
          <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
            <Image src="/logo-droplet-v5.png" alt="" width={95} height={95} priority className="h-12 w-auto transition-transform group-hover:-rotate-3" />
            <span className="max-w-[10rem] font-heading text-base font-extrabold leading-tight tracking-tight text-brand-700 sm:max-w-none sm:text-lg xl:text-xl">{SITE.name}</span>
          </Link>

          <nav className="hidden gap-6 xl:flex xl:ml-auto xl:mr-2" aria-label="Main">
            {NAV_LINKS.map((l) => <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined} className={link}>{l.name}</Link>)}
            <MegaMenu pathname={pathname} />
            {NAV_LAST.map((l) => <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined} className={link}>{l.name}</Link>)}
          </nav>

          <div className="hidden xl:block"><Button href="/quote">Request a Quote</Button></div>

          <button className="p-2 -mr-2 rounded-md xl:hidden hover:bg-slate-100" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {open && (
          <nav id="mobile-nav" className="flex flex-col pb-4 xl:hidden" aria-label="Mobile">
            {NAV_LINKS.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={active(l.href) ? "page" : undefined} className={`${link} border-b border-slate-200`}>{l.name}</Link>)}
            {NAV_GROUPS.map((g) => (
              <details key={g.name} className="border-b group border-slate-200" open={g.items.some((i) => active(i.href))}>
                <summary className={`${link} flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden`}>
                  {g.name}
                  <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
                </summary>
                <ul className="pb-2 pl-3">
                  {g.items.map((i) => (
                    <li key={i.href}>
                      <Link href={i.href} onClick={() => setOpen(false)} aria-current={active(i.href) ? "page" : undefined} className={`${link} block !py-2.5 !text-base`}>{i.name}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            {NAV_LAST.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={active(l.href) ? "page" : undefined} className={`${link} border-b border-slate-200`}>{l.name}</Link>)}
            <Button href="/quote" className="mt-4">Request a Quote</Button>
          </nav>
        )}
      </div>
    </header>
  );
}
