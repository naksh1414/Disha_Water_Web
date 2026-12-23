"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { BarChart3, Boxes, Briefcase, Gauge, Inbox, KeyRound, LogOut, Menu, MessageSquareQuote, ScrollText, FileBadge, Video, Images, Wrench, Droplets, Factory, Settings, ExternalLink, X } from "lucide-react";

const groups = [
  { title: "", links: [{ href: "/admin", label: "Dashboard", icon: Gauge }] },
  {
    title: "Website content",
    links: [
      { href: "/admin/solutions", label: "Solutions", icon: Droplets },
      { href: "/admin/products", label: "Products", icon: Boxes },
      { href: "/admin/services", label: "Services", icon: Wrench },
      { href: "/admin/industries", label: "Industries", icon: Factory },
      { href: "/admin/projects", label: "Previous works", icon: Briefcase },
      { href: "/admin/certificates", label: "Achievements", icon: FileBadge },
      { href: "/admin/gallery", label: "Photo gallery", icon: Images },
      { href: "/admin/videos", label: "Videos", icon: Video },
      { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
      { href: "/admin/settings", label: "Site settings", icon: Settings },
    ],
  },
  {
    title: "Visitors",
    links: [
      { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
      { href: "/admin/metrics", label: "Metrics", icon: BarChart3 },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/admin/audit", label: "Audit log", icon: ScrollText },
      { href: "/admin/password", label: "Password", icon: KeyRound },
    ],
  },
];

function Brand() {
  return (
    <Link href="/admin" className="flex items-center gap-3">
      <Image src="/logo-droplet-v5.png" alt="" width={79} height={82} className="h-9 w-auto" />
      <span className="leading-tight"><span className="block font-heading text-[15px] font-extrabold tracking-tight text-ink">Disha Water</span><span className="block text-xs text-slate-500">Admin panel</span></span>
    </Link>
  );
}

export default function AdminNav({ email, unread }: { email: string; unread: number }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const on = (h: string) => (h === "/admin" ? pathname === "/admin" : pathname.startsWith(h));
  async function out() {
    await fetch("/api/admin/logout", { method: "POST" });
    toast.success("Signed out.");
    router.push("/admin/login");
    router.refresh();
  }

  const links = (
    <nav aria-label="Admin" className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
      {groups.map((g, gi) => (
        <div key={gi}>
          {g.title && <p className="px-3.5 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">{g.title}</p>}
          <ul className="space-y-1">
            {g.links.map((l) => {
              const active = on(l.href);
              return (
                <li key={l.href}>
                  <Link href={l.href} aria-current={active ? "page" : undefined}
                    className={`group relative flex items-center gap-3 rounded-md px-3.5 py-3 text-base font-medium transition-colors ${active ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-100 hover:text-ink"}`}>
                    {active && <span aria-hidden className="absolute inset-y-1.5 left-0 w-1 rounded-r-full bg-brand-600" />}
                    <l.icon className={`size-5 ${active ? "text-brand-600" : "text-slate-400 group-hover:text-slate-600"}`} aria-hidden />
                    {l.label}
                    {l.href === "/admin/enquiries" && unread > 0 && <span className="ml-auto rounded-full bg-brand-600 px-2 py-0.5 text-xs font-bold text-white">{unread}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  const user = (
    <div className="border-t border-slate-200 p-3">
      <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-md px-3 py-2.5 text-base font-medium text-slate-600 hover:bg-slate-100 hover:text-ink"><ExternalLink className="size-5 text-slate-400" aria-hidden />View website</a>
      <div className="mt-1 flex items-center gap-3 rounded-md px-3 py-2">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-100 text-sm font-bold uppercase text-brand-700">{email[0]}</span>
        <p className="min-w-0 flex-1 truncate text-xs text-slate-500">{email}</p>
        <button onClick={out} className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-red-600" aria-label="Sign out" title="Sign out"><LogOut className="size-4" /></button>
      </div>
    </div>
  );

  return (
    <>
      {/* desktop: fixed light sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="px-5 py-5"><Brand /></div>
        {links}
        {user}
      </aside>

      {/* mobile: top bar with a slide-in drawer */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <Brand />
        <button onClick={() => setOpen(true)} className="rounded-md p-2 hover:bg-slate-100" aria-label="Open menu" aria-expanded={open}><Menu className="size-5" /></button>
      </header>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} aria-label="Close menu" />
          <aside className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between px-5 py-4"><Brand /><button onClick={() => setOpen(false)} className="rounded-md p-2 hover:bg-slate-100" aria-label="Close menu"><X className="size-5" /></button></div>
            {links}
            {user}
          </aside>
        </div>
      )}
    </>
  );
}
