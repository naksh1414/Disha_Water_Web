import BarChart from "@/components/admin/BarChart";
import { PageTitle, Panel } from "@/components/admin/ui";
import { getMetrics } from "@/lib/metrics/repo";

const List = ({ title, rows }: { title: string; rows: { label: string; n: number }[] }) => (
  <Panel>
    <h2 className="text-lg font-bold">{title}</h2>
    {rows.length === 0 ? <p className="mt-3 text-sm text-slate-500">No data yet.</p> : (
      <ol className="mt-3 divide-y divide-slate-100">
        {rows.map((r) => <li key={r.label} className="flex justify-between gap-4 py-2 text-sm"><span className="truncate">{r.label}</span><span className="font-semibold tabular-nums">{r.n}</span></li>)}
      </ol>
    )}
  </Panel>
);

export default async function Metrics() {
  const m = await getMetrics(30);
  const stats = [["Visitors", m.visitors], ["Page views", m.pageViews], ["Enquiries sent", m.enquiriesSent], ["Enquiries, all time", m.enquiriesTotal]] as const;
  return (
    <>
      <PageTitle title="Metrics" text="Last 30 days. Your own visits to the admin and bots are not counted. Visitors are counted without storing who they are." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([l, v]) => <li key={l} className="rounded-3xl border border-slate-200 bg-white p-6"><p className="text-4xl font-extrabold tracking-tight tabular-nums">{v}</p><p className="mt-1 text-sm text-slate-600">{l}</p></li>)}
      </ul>
      <Panel className="mt-6"><h2 className="mb-4 text-lg font-bold">Page views per day</h2><BarChart data={m.daily} /></Panel>
      <div className="mt-6 grid gap-6 md:grid-cols-2"><List title="Top pages" rows={m.topPages} /><List title="Devices" rows={m.devices} /></div>
    </>
  );
}
