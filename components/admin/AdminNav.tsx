"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Boxes, Briefcase, Gauge, Inbox, KeyRound, LogOut, MessageSquareQuote, ScrollText, Settings, BarChart3, Droplets } from "lucide-react";

const links = [
  { href: "/admin", label: "Dashboard", icon: Gauge },
  { href: "/admin/products", label: "Products", icon: Boxes },
  { href: "/admin/projects", label: "Previous works", icon: Briefcase },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/settings", label: "Site numbers", icon: Settings },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/metrics", label: "Metrics", icon: BarChart3 },
  { href: "/admin/audit", label: "Audit log", icon: ScrollText },
  { href: "/admin/password", label: "Password", icon: KeyRound },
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
  return (
    <aside className="border-b border-slate-200 bg-white lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:border-b-0 lg:border-r">
      <div className="flex items-center gap-2.5 px-5 py-4">
        <span className="grid size-9 place-items-center rounded-xl bg-brand-600 text-white"><Droplets className="size-4" aria-hidden /></span>
        <span className="font-heading text-lg font-extrabold tracking-tight">Disha Admin</span>
      </div>
      <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible">
        {links.map((l) => (
          <Link key={l.href} href={l.href} aria-current={on(l.href) ? "page" : undefined}
            className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${on(l.href) ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-50 hover:text-ink"}`}>
            <l.icon className="size-[18px]" aria-hidden />
            {l.label}
            {l.href === "/admin/enquiries" && unread > 0 && <span className="ml-auto rounded-full bg-brand-600 px-2 py-0.5 text-xs font-bold text-white">{unread}</span>}
          </Link>
        ))}
      </nav>
      <div className="hidden border-t border-slate-200 p-4 lg:absolute lg:inset-x-0 lg:bottom-0 lg:block">
        <p className="truncate text-xs text-slate-500">{email}</p>
        <button onClick={out} className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-brand-600"><LogOut className="size-4" aria-hidden />Sign out</button>
      </div>
      <button onClick={out} className="flex items-center gap-2 px-5 pb-3 text-sm font-medium text-slate-700 lg:hidden"><LogOut className="size-4" aria-hidden />Sign out</button>
    </aside>
  );
}
