import Link from "next/link";
import EnquiryRow from "@/components/admin/EnquiryRow";
import { PageTitle } from "@/components/admin/ui";
import { listEnquiries } from "@/lib/enquiries/repo";

const SIZE = 20;

export default async function Enquiries({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const { rows, total } = await listEnquiries(page, SIZE);
  const pages = Math.max(1, Math.ceil(total / SIZE));
  return (
    <>
      <PageTitle title="Enquiries" text="Everything sent through the website forms, newest first. Unread ones are marked with a blue dot." />
      {rows.length === 0 ? (
        <p className="rounded-3xl border border-slate-200 bg-white p-8 text-slate-600">No enquiries yet.</p>
      ) : (
        <ul className="space-y-3">{rows.map((e) => <EnquiryRow key={e.id} e={e} />)}</ul>
      )}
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
