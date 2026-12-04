import Link from "next/link";
import { Boxes, Briefcase, Inbox, Users } from "lucide-react";
import { PageTitle, Panel } from "@/components/admin/ui";
import { getDb } from "@/lib/db/mongo";
import { getMetrics } from "@/lib/metrics/repo";

export default async function Dashboard() {
  const db = await getDb();
  const [products, projects, unread, m] = await Promise.all([
    db.collection("products").countDocuments(),
    db.collection("projects").countDocuments(),
    db.collection("enquiries").countDocuments({ read: false }),
    getMetrics(30),
  ]);
  const cards = [
    { href: "/admin/enquiries", label: "Unread enquiries", value: unread, icon: Inbox },
    { href: "/admin/products", label: "Products", value: products, icon: Boxes },
    { href: "/admin/projects", label: "Projects", value: projects, icon: Briefcase },
    { href: "/admin/metrics", label: "Visitors, 30 days", value: m.visitors, icon: Users },
  ];
  return (
    <>
      <PageTitle title="Dashboard" text="What is happening on the website." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <li key={c.label}>
            <Link href={c.href} className="block rounded-3xl border border-slate-200 bg-white p-6 transition-colors hover:border-ink/30">
              <c.icon className="size-6 text-brand-600" aria-hidden />
              <p className="mt-4 text-4xl font-extrabold tracking-tight tabular-nums">{c.value}</p>
              <p className="mt-1 text-sm text-slate-600">{c.label}</p>
            </Link>
          </li>
        ))}
      </ul>
      <Panel className="mt-6">
        <h2 className="text-xl font-bold">Quick actions</h2>
        <ul className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
          {[["/admin/products/new", "Add a product"], ["/admin/projects/new", "Add a project"], ["/admin/testimonials/new", "Add a testimonial"], ["/admin/settings", "Change the numbers"]].map(([h, l]) => (
            <li key={h}><Link href={h} className="inline-flex h-10 items-center rounded-md border border-slate-300 px-4 hover:border-ink">{l}</Link></li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
