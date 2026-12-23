"use client";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Mail, Phone, Building2 } from "lucide-react";
import type { Enquiry } from "@/lib/enquiries/repo";

const when = (iso: string) => new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

export default function EnquiryRow({ e }: { e: Enquiry }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  async function toggle() {
    setBusy(true);
    const res = await fetch(`/api/admin/enquiries/${e.id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ read: !e.read }) });
    if (res.ok) toast.success(e.read ? "Marked as unread." : "Marked as read.");
    else toast.error("Could not update the enquiry.");
    router.refresh();
    setBusy(false);
  }

  return (
    <li className={`rounded-lg border bg-white ${e.read ? "border-slate-200" : "border-brand-300 shadow-sm"}`}>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center gap-4 p-5 text-left">
        <span aria-hidden className={`size-2.5 shrink-0 rounded-full ${e.read ? "bg-slate-300" : "bg-brand-600"}`} />
        <span className="min-w-0 flex-1">
          <span className={`block truncate ${e.read ? "font-medium" : "font-bold"}`}>{e.name}{e.company && <span className="font-normal text-slate-500"> · {e.company}</span>}</span>
          <span className="block truncate text-sm text-slate-500">{e.message}</span>
        </span>
        <span className="hidden shrink-0 text-right text-xs text-slate-500 sm:block">{when(e.createdAt)}<br />{e.source}{e.service && ` · ${e.service}`}</span>
      </button>
      {open && (
        <div className="border-t border-slate-200 p-5">
          <p className="whitespace-pre-wrap leading-relaxed">{e.message}</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            <li className="flex items-center gap-2"><Mail className="size-4" aria-hidden /><a href={`mailto:${e.email}`} className="hover:text-brand-600">{e.email}</a></li>
            {e.phone && <li className="flex items-center gap-2"><Phone className="size-4" aria-hidden /><a href={`tel:${e.phone.replace(/\s/g, "")}`} className="hover:text-brand-600">{e.phone}</a></li>}
            {e.company && <li className="flex items-center gap-2"><Building2 className="size-4" aria-hidden />{e.company}</li>}
          </ul>
          <button type="button" onClick={toggle} disabled={busy} className="mt-5 h-10 rounded-md border border-slate-300 px-4 text-sm font-semibold hover:border-ink disabled:opacity-50">{e.read ? "Mark as new" : "Mark as read"}</button>
        </div>
      )}
    </li>
  );
}
