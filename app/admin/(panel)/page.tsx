import Link from "next/link";
import { ArrowUpRight, Boxes, Briefcase, Inbox, MessageSquareQuote, Settings, Users } from "lucide-react";
import BarChart from "@/components/admin/BarChart";
import { Panel } from "@/components/admin/ui";
import { getDb } from "@/lib/db/mongo";
import { listEnquiries } from "@/lib/enquiries/repo";
import { getMetrics } from "@/lib/metrics/repo";

const greeting = () => {
  const h = Number(new Date().toLocaleString("en-IN", { hour: "numeric", hour12: false, timeZone: "Asia/Kolkata" }));
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
};
const ago = (iso: string) => {
  const m = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  return m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`;
};

export default async function Dashboard() {
  const db = await getDb();
  const [products, projects, unread, m, recent] = await Promise.all([
    db.collection("products").countDocuments(),
    db.collection("projects").countDocuments(),
    db.collection("enquiries").countDocuments({ read: false }),
    getMetrics(30),
    listEnquiries(1, 5),
  ]);
  const cards = [
    { href: "/admin/enquiries", label: "Unread enquiries", value: unread, icon: Inbox, tone: "bg-[#fff1bf]", icon_: "bg-sun text-ink" },
    { href: "/admin/metrics", label: "Visitors, 30 days", value: m.visitors, icon: Users, tone: "bg-[#e1eafa]", icon_: "bg-band text-white" },
    { href: "/admin/products", label: "Products", value: products, icon: Boxes, tone: "bg-[#d9f2f5]", icon_: "bg-aqua text-white" },
    { href: "/admin/projects", label: "Projects", value: projects, icon: Briefcase, tone: "bg-lav", icon_: "bg-[#7c5cd6] text-white" },
  ];
  const actions = [
    { href: "/admin/products/new", label: "Add a product", icon: Boxes },
    { href: "/admin/projects/new", label: "Add a project", icon: Briefcase },
    { href: "/admin/testimonials/new", label: "Add a testimonial", icon: MessageSquareQuote },
    { href: "/admin/settings", label: "Change the numbers", icon: Settings },
  ];

  return (
    <>
      <header className="mb-8">
        <p className="text-sm font-medium text-slate-500">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Kolkata" })}</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight md:text-4xl">{greeting()}</h1>
        <p className="mt-1 text-slate-600">{unread > 0 ? `You have ${unread} unread ${unread === 1 ? "enquiry" : "enquiries"}.` : "No unread enquiries. All caught up."}</p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <li key={c.label}>
            <Link href={c.href} className={`group block rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 ${c.tone}`}>
              <div className="flex items-start justify-between">
                <span className={`grid size-12 place-items-center rounded-2xl ${c.icon_}`}><c.icon className="size-6" aria-hidden /></span>
                <ArrowUpRight className="size-5 text-ink/40 transition-colors group-hover:text-ink" aria-hidden />
              </div>
              <p className="mt-6 text-4xl font-extrabold tracking-tight tabular-nums">{c.value}</p>
              <p className="mt-1 text-sm font-medium text-ink/70">{c.label}</p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <Panel className="lg:col-span-3">
          <div className="flex items-start justify-between gap-4">
            <div><h2 className="text-lg font-bold">Page views</h2><p className="text-sm text-slate-500">Last 30 days</p></div>
            <p className="text-3xl font-extrabold tabular-nums">{m.pageViews}</p>
          </div>
          <div className="mt-6"><BarChart data={m.daily} /></div>
        </Panel>

        <Panel className="lg:col-span-2">
          <div className="flex items-center justify-between"><h2 className="text-lg font-bold">Latest enquiries</h2><Link href="/admin/enquiries" className="text-sm font-semibold text-brand-600 hover:underline">View all</Link></div>
          {recent.rows.length === 0 ? <p className="mt-6 text-sm text-slate-500">No enquiries yet.</p> : (
            <ul className="mt-4 divide-y divide-slate-100">
              {recent.rows.map((e) => (
                <li key={e.id}>
                  <Link href="/admin/enquiries" className="flex items-start gap-3 py-3 hover:opacity-80">
                    <span aria-hidden className={`mt-2 size-2 shrink-0 rounded-full ${e.read ? "bg-slate-300" : "bg-brand-600"}`} />
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-sm ${e.read ? "font-medium" : "font-bold"}`}>{e.name}</span>
                      <span className="block truncate text-sm text-slate-500">{e.message}</span>
                    </span>
                    <span className="shrink-0 text-xs text-slate-400">{ago(e.createdAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <h2 className="mb-4 mt-8 text-lg font-bold">Quick actions</h2>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {actions.map((a) => (
          <li key={a.href}>
            <Link href={a.href} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-brand-600">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><a.icon className="size-5" aria-hidden /></span>
              <span className="font-semibold">{a.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
