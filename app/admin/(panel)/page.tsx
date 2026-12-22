import Link from "next/link";
import { ArrowRight, Boxes, Briefcase, Droplets, Eye, Factory, FileBadge, Images, Inbox, MessageSquareQuote, Settings, Users, Video, Wrench } from "lucide-react";
import BarChart from "@/components/admin/BarChart";
import { Panel } from "@/components/admin/ui";
import { countKinds, type Kind } from "@/lib/content/store";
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

// What the admin can manage, in the order of the sidebar.
const content: { kind: Kind; label: string; href: string; icon: typeof Boxes }[] = [
  { kind: "solutions", label: "Solutions", href: "/admin/solutions", icon: Droplets },
  { kind: "products", label: "Products", href: "/admin/products", icon: Boxes },
  { kind: "services", label: "Services", href: "/admin/services", icon: Wrench },
  { kind: "industries", label: "Industries", href: "/admin/industries", icon: Factory },
  { kind: "projects", label: "Previous works", href: "/admin/projects", icon: Briefcase },
  { kind: "certificates", label: "Achievements", href: "/admin/certificates", icon: FileBadge },
  { kind: "gallery", label: "Photo gallery", href: "/admin/gallery", icon: Images },
  { kind: "videos", label: "Videos", href: "/admin/videos", icon: Video },
  { kind: "testimonials", label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
];

export default async function Dashboard() {
  const db = await getDb();
  const [unread, total, m, recent, counts] = await Promise.all([
    db.collection("enquiries").countDocuments({ read: false }),
    db.collection("enquiries").countDocuments(),
    getMetrics(30),
    listEnquiries(1, 5),
    countKinds(content.map((c) => c.kind)),
  ]);
  const stats = [
    { href: "/admin/enquiries", label: "Unread enquiries", value: unread, hint: `${total} in total`, icon: Inbox, alert: unread > 0 },
    { href: "/admin/metrics", label: "Visitors", value: m.visitors, hint: "last 30 days", icon: Users },
    { href: "/admin/metrics", label: "Page views", value: m.pageViews, hint: "last 30 days", icon: Eye },
    { href: "/admin/products", label: "Products", value: counts.products, hint: "on the website", icon: Boxes },
  ];

  return (
    <>
      <header className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Kolkata" })}</p>
          <h1 className="mt-0.5 text-2xl font-bold tracking-tight md:text-[1.7rem]">{greeting()}</h1>
          <p className="mt-1 text-[15px] text-slate-500">{unread > 0 ? `You have ${unread} unread ${unread === 1 ? "enquiry" : "enquiries"} waiting.` : "No unread enquiries. You are all caught up."}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/products/new" className="inline-flex h-10 items-center rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold hover:border-brand-600 hover:text-brand-700">Add product</Link>
          <Link href="/admin/solutions/new" className="inline-flex h-10 items-center rounded-md bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">Add solution</Link>
        </div>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((c) => (
          <li key={c.label}>
            <Link href={c.href} className="group block rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">{c.label}</p>
                <span className={`grid size-9 place-items-center rounded-md ${c.alert ? "bg-amber-50 text-amber-600" : "bg-brand-50 text-brand-600"}`}><c.icon className="size-[18px]" aria-hidden /></span>
              </div>
              <p className="mt-3 text-3xl font-bold tracking-tight tabular-nums">{c.value}</p>
              <p className="mt-0.5 text-xs text-slate-400">{c.hint}</p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-5 grid gap-5 lg:grid-cols-5">
        <Panel className="lg:col-span-3">
          <div className="flex items-start justify-between gap-4">
            <div><h2 className="font-semibold">Visitors</h2><p className="text-sm text-slate-500">Daily page views, last 30 days</p></div>
            <p className="text-2xl font-bold tabular-nums">{m.pageViews}</p>
          </div>
          <div className="mt-5"><BarChart data={m.daily} /></div>
        </Panel>

        <Panel className="lg:col-span-2">
          <div className="flex items-center justify-between"><h2 className="font-semibold">Latest enquiries</h2><Link href="/admin/enquiries" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline">View all<ArrowRight className="size-3.5" aria-hidden /></Link></div>
          {recent.rows.length === 0 ? <p className="mt-6 rounded-md border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">No enquiries yet.</p> : (
            <ul className="mt-3 divide-y divide-slate-100">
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

      <div className="mt-8 mb-3 flex items-end justify-between"><h2 className="text-lg font-semibold">Manage your website</h2><Link href="/admin/settings" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-brand-700"><Settings className="size-4" aria-hidden />Site settings</Link></div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {content.map((c) => (
          <li key={c.kind}>
            <Link href={c.href} className="group flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:border-brand-300">
              <span className="grid size-10 shrink-0 place-items-center rounded-md bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white"><c.icon className="size-5" aria-hidden /></span>
              <span className="min-w-0 flex-1"><span className="block font-semibold">{c.label}</span><span className="block text-xs text-slate-500">{counts[c.kind]} {counts[c.kind] === 1 ? "item" : "items"}</span></span>
              <ArrowRight aria-hidden className="size-4 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-600" />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
