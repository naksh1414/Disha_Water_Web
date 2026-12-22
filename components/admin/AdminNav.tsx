"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, Boxes, Briefcase, Gauge, Inbox, KeyRound, LogOut, MessageSquareQuote, ScrollText, FileBadge, Video, Images, Wrench, Droplets, Factory, Settings, ExternalLink } from "lucide-react";

const groups = [
  { title: "", links: [{ href: "/admin", label: "Dashboard", icon: Gauge }] },
  {
    title: "Website content",
    links: [
      { href: "/admin/services", label: "Services", icon: Wrench },
      { href: "/admin/solutions", label: "Solutions", icon: Droplets },
      { href: "/admin/industries", label: "Industries", icon: Factory },
      { href: "/admin/products", label: "Products", icon: Boxes },
      { href: "/admin/projects", label: "Previous works", icon: Briefcase },
      { href: "/admin/certificates", label: "Achievements", icon: FileBadge },
      { href: "/admin/gallery", label: "Photo gallery", icon: Images },
      { href: "/admin/videos", label: "Videos", icon: Video },
      { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
      { href: "/admin/settings", label: "Site numbers", icon: Settings },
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

export default function AdminNav({ email, unread }: { email: string; unread: number }) {
  const pathname = usePathname();
  const router = useRouter();
  const on = (h: string) => (h === "/admin" ? pathname === "/admin" : pathname.startsWith(h));
  async function out() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }
  const item = (active: boolean) => `flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${active ? "bg-brand-600 text-white shadow-lg shadow-brand-600/30" : "text-slate-300 hover:bg-white/10 hover:text-white"}`;

  return (
    <aside className="bg-ink text-white lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-64 lg:flex-col">
      <div className="flex items-center justify-between px-5 py-4 lg:py-6">
        <Link href="/admin" className="flex items-center gap-2.5">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white"><Image src="/logo-droplet-v5.png" alt="" width={79} height={82} className="h-8 w-auto" /></span>
          <span className="leading-tight"><span className="block font-heading text-[15px] font-extrabold tracking-tight">Disha Water Treatments Pvt Ltd</span><span className="block text-xs text-slate-400">Admin panel</span></span>
        </Link>
        <button onClick={out} className="text-slate-300 hover:text-white lg:hidden" aria-label="Sign out"><LogOut className="size-5" /></button>
      </div>

      <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:gap-0 lg:overflow-y-auto lg:pb-0">
        {groups.map((g, gi) => (
          <div key={gi} className="flex gap-1 lg:block lg:space-y-1 lg:py-2">
            {g.title && <p className="hidden px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500 lg:block">{g.title}</p>}
            {g.links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={on(l.href) ? "page" : undefined} className={item(on(l.href))}>
                <l.icon className="size-[18px]" aria-hidden />
                {l.label}
                {l.href === "/admin/enquiries" && unread > 0 && <span className="ml-auto rounded-full bg-sun px-2 py-0.5 text-xs font-bold text-ink">{unread}</span>}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      <div className="hidden border-t border-white/10 p-4 lg:block">
        <a href="/" target="_blank" rel="noopener noreferrer" className="mb-3 flex items-center gap-2 text-sm text-slate-300 hover:text-white"><ExternalLink className="size-4" aria-hidden />View website</a>
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-sm font-bold uppercase">{email[0]}</span>
          <div className="min-w-0 flex-1"><p className="truncate text-xs text-slate-300">{email}</p><button onClick={out} className="text-sm font-semibold text-white hover:text-accent-300">Sign out</button></div>
        </div>
      </div>
    </aside>
  );
}
