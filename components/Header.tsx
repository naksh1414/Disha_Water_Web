"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_GROUPS, NAV_LAST, NAV_LINKS } from "@/lib/nav";
import { SITE } from "@/lib/site";
import Button from "./Button";

// One shared panel for the two dropdown groups. Hover is handled in Header: opening is instant, closing waits a beat
// so the pointer can cross the gap between the bar and the panel, or slide from one trigger to the other.
function MegaPanel({ open, focus, pathname, close }: { open: boolean; focus: string | null; pathname: string; close: () => void }) {
  const on = (href: string) => pathname.startsWith(href);
  return (
    <div id="mega-panel" aria-hidden={!open}
      className={`absolute inset-x-0 top-12 z-50 mx-auto max-w-4xl origin-top px-5 pt-8 transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-2 scale-[0.98] opacity-0"}`}>
      <div className="grid gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-ink/10">
        {NAV_GROUPS.map((g) => (
          <div key={g.name} className={`rounded-xl p-3 transition-colors duration-200 ${g.name === focus ? "bg-brand-50/70" : ""}`}>
            <p className="px-3 pb-2 text-xs font-bold tracking-wide uppercase text-slate-500">{g.name}</p>
            <ul className="grid grid-cols-3 auto-rows-fr gap-y-1">
              {g.items.map((it, i) => (
                <li key={it.href} style={{ transitionDelay: open ? `${60 + i * 25}ms` : "0ms" }} className={`transition-[opacity,transform] duration-300 ${open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}>
                  <Link href={it.href} onClick={close} tabIndex={open ? 0 : -1} aria-current={on(it.href) ? "page" : undefined}
                    className="flex items-start gap-3 rounded-lg px-3 py-2.5 group hover:bg-white hover:shadow-sm">
                    {it.icon && <span aria-hidden className="grid mt-0.5 bg-white border rounded-lg size-9 shrink-0 place-items-center text-brand-600 border-slate-200 group-hover:border-brand-200"><it.icon className="size-[18px]" /></span>}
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
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const root = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const show = (name: string) => { clearTimeout(timer.current); setOpenGroup(name); };
  const hide = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpenGroup(null), 220); };
  const closeNow = () => { clearTimeout(timer.current); setOpenGroup(null); };
  useEffect(() => closeNow, []);
  useEffect(() => { setOpenGroup(null); }, [pathname]);
  useEffect(() => {
    if (!openGroup) return;
    const out = (e: MouseEvent) => !root.current?.contains(e.target as Node) && closeNow();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && closeNow();
    document.addEventListener("mousedown", out);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", out); document.removeEventListener("keydown", esc); };
  }, [openGroup]);
  const trigger = (g: { name: string; items: { href: string }[] }) => {
    const isOpen = openGroup === g.name;
    return (
      <button key={g.name} type="button" aria-expanded={isOpen} aria-controls="mega-panel"
        onMouseEnter={() => show(g.name)} onFocus={() => show(g.name)} onClick={() => (isOpen ? closeNow() : show(g.name))}
        className={`flex items-center gap-1 py-3 text-base 2xl:text-lg font-medium whitespace-nowrap transition-colors hover:text-brand-600 ${isOpen ? "text-brand-600" : ""} ${g.items.some((x) => active(x.href)) ? "font-semibold text-brand-600" : ""}`}>
        {g.name}
        <ChevronDown aria-hidden className={`size-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>
    );
  };
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const link = "py-3 text-base 2xl:text-lg font-medium whitespace-nowrap transition-colors hover:text-brand-600 aria-[current=page]:font-semibold aria-[current=page]:text-brand-600";

  const group = (name: string) => NAV_GROUPS.filter((g) => g.name === name).map((g) => (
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
            ));

  return (
    <header ref={root} onMouseEnter={() => clearTimeout(timer.current)} onMouseLeave={hide} className="sticky top-0 z-50 px-3 pt-3">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/70 bg-white/70 px-7 shadow-lg shadow-ink/10 backdrop-blur-xl">
        <div className="flex items-center justify-between h-16 gap-6 xl:gap-10">
          <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
            <Image src="/logo-droplet-v5.png" alt="" width={95} height={95} priority className="h-11 w-auto transition-transform group-hover:-rotate-3" />
            <span aria-label={SITE.name} className="flex flex-col font-heading text-base/[1.05] font-extrabold tracking-tight text-brand-700 xl:text-lg/[1.05]">
              <span aria-hidden>Disha Water</span>
              <span aria-hidden>Treatments Pvt Ltd</span>
            </span>
          </Link>

          <nav className="hidden gap-6 xl:flex" aria-label="Main">
            {trigger(NAV_GROUPS[0])}
            {NAV_LINKS.map((l) => <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined} className={link}>{l.name}</Link>)}
            {trigger(NAV_GROUPS[1])}
            {NAV_LAST.map((l) => <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined} className={link}>{l.name}</Link>)}
          </nav>

          <div className="hidden xl:block"><Button href="/quote">Request a Quote</Button></div>

          <button className="p-2 -mr-2 rounded-md xl:hidden hover:bg-slate-100" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        <MegaPanel open={openGroup !== null} focus={openGroup} pathname={pathname} close={closeNow} />

        {open && (
          <nav id="mobile-nav" className="flex flex-col pb-4 xl:hidden" aria-label="Mobile">
            {group("About us")}
            {NAV_LINKS.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={active(l.href) ? "page" : undefined} className={`${link} border-b border-slate-200`}>{l.name}</Link>)}
            {group("Leadership")}
            {NAV_LAST.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={active(l.href) ? "page" : undefined} className={`${link} border-b border-slate-200`}>{l.name}</Link>)}
            <Button href="/quote" className="mt-4">Request a Quote</Button>
          </nav>
        )}
      </div>
    </header>
  );
}
