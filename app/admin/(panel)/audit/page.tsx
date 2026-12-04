import Link from "next/link";
import { PageTitle } from "@/components/admin/ui";
import { listAudit, verifyAuditChain } from "@/lib/audit/repo";

const SIZE = 30;
const when = (d: Date) => d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

export default async function Audit({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const [{ entries, total }, chain] = await Promise.all([listAudit(page, SIZE), verifyAuditChain()]);
  const pages = Math.max(1, Math.ceil(total / SIZE));
  return (
    <>
      <PageTitle title="Audit log" text="Every sign in and every change made in this panel. Entries cannot be edited or deleted here." />
      <p role="status" className={`mb-6 inline-block rounded-full px-4 py-1.5 text-sm font-semibold ${chain.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
        {chain.ok ? `Log intact (${chain.count} entries)` : `Log broken at entry #${chain.brokenAt}`}
      </p>
      <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500"><tr><th className="p-4">When</th><th className="p-4">Who</th><th className="p-4">Action</th><th className="p-4">Detail</th><th className="p-4">IP</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {entries.map((e) => (
              <tr key={e.seq}>
                <td className="whitespace-nowrap p-4 text-slate-600">{when(e.at)}</td>
                <td className="p-4">{e.actorEmail}</td>
                <td className="p-4 font-medium">{e.action.replaceAll("_", " ")}</td>
                <td className="p-4 text-slate-600">{e.targetLabel ?? ""}</td>
                <td className="p-4 text-slate-500">{e.ip}</td>
              </tr>
            ))}
            {entries.length === 0 && <tr><td colSpan={5} className="p-6 text-slate-500">Nothing recorded yet.</td></tr>}
          </tbody>
        </table>
      </div>
      {pages > 1 && (
        <nav aria-label="Pages" className="mt-6 flex items-center justify-between text-sm">
          {page > 1 ? <Link href={`?page=${page - 1}`} className="font-semibold text-brand-600">Newer</Link> : <span />}
          <span className="text-slate-500">Page {page} of {pages}</span>
          {page < pages ? <Link href={`?page=${page + 1}`} className="font-semibold text-brand-600">Older</Link> : <span />}
        </nav>
      )}
    </>
  );
}
