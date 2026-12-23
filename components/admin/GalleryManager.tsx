"use client";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { inputCls, Panel } from "./ui";
import type { GalleryPhoto } from "@/lib/content/schemas";

type Row = GalleryPhoto;
const body = ({ image, alt, order, published }: Row) => JSON.stringify({ image, alt, order, published });
const JSON_HEADERS = { "content-type": "application/json" };

export default function GalleryManager({ initial }: { initial: Row[] }) {
  const router = useRouter();
  const [rows, setRows] = useState(initial);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  const fail = async (res: Response) => {
    const msg = ((await res.json().catch(() => null)) as { error?: string } | null)?.error ?? "Something went wrong.";
    setError(msg);
    toast.error(msg);
  };

  async function add(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (!files.length) return;
    setError("");
    let next = rows.reduce((m, r) => Math.max(m, r.order), 0) + 1;
    const added: Row[] = [];
    for (const [i, file] of files.entries()) {
      setBusy(`Uploading ${i + 1} of ${files.length}...`);
      const form = new FormData();
      form.set("file", file);
      const up = await fetch("/api/admin/upload", { method: "POST", body: form });
      const json = (await up.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!up.ok || !json.url) { setError(`${file.name}: ${json.error ?? "Upload failed."}`); toast.error(`${file.name}: ${json.error ?? "Upload failed."}`); continue; }
      const row = { image: json.url, alt: "", order: next++, published: true };
      const res = await fetch("/api/admin/gallery", { method: "POST", headers: JSON_HEADERS, body: JSON.stringify(row) });
      if (!res.ok) { await fail(res); continue; }
      added.push({ ...row, id: ((await res.json()) as { id: string }).id });
    }
    setRows((s) => [...s, ...added]);
    if (added.length) toast.success(`${added.length} ${added.length === 1 ? "photo" : "photos"} added.`);
    setBusy("");
    router.refresh();
  }

  async function save(next: Row) {
    setRows((s) => s.map((r) => (r.id === next.id ? next : r)));
    const res = await fetch(`/api/admin/gallery/${next.id}`, { method: "PATCH", headers: JSON_HEADERS, body: body(next) });
    if (!res.ok) await fail(res);
    else { toast.success("Photo updated."); router.refresh(); }
  }

  async function move(i: number, d: -1 | 1) {
    const j = i + d;
    if (j < 0 || j >= rows.length) return;
    const a = rows[i], b = rows[j];
    // swap positions; give them distinct orders first if they tie
    const [oa, ob] = a.order === b.order ? [j, i] : [b.order, a.order];
    const next = rows.slice();
    next[i] = { ...b, order: ob };
    next[j] = { ...a, order: oa };
    setRows(next);
    await Promise.all([save(next[i]), save(next[j])]);
  }

  async function remove(r: Row) {
    if (!confirm("Delete this photo from the gallery? This cannot be undone.")) return;
    const res = await fetch(`/api/admin/gallery/${r.id}`, { method: "DELETE" });
    if (!res.ok) return fail(res);
    setRows((s) => s.filter((x) => x.id !== r.id));
    toast.success("Photo deleted.");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <Panel>
        <label className="inline-flex h-11 cursor-pointer items-center rounded-md bg-brand-600 px-5 text-sm font-semibold text-white hover:bg-ink">
          {busy || "Add photos"}
          <input type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={add} disabled={!!busy} className="sr-only" />
        </label>
        <p className="mt-2 text-sm text-slate-500">JPEG, PNG or WebP, up to 5 MB each. Select several files at once.</p>
        {error && <p role="alert" className="mt-3 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      </Panel>

      {rows.length === 0 ? <p className="rounded-lg border border-slate-200 bg-white p-8 text-slate-600">No photos yet. Add the first ones above.</p> : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((r, i) => (
            <li key={r.id} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
              <div className="relative aspect-[4/3] bg-slate-100">
                {/* plain img: photos come from R2 or the site itself */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.image} alt={r.alt} className={`size-full object-cover ${r.published ? "" : "opacity-40"}`} />
              </div>
              <div className="space-y-3 p-4">
                <input aria-label="Photo description" placeholder="Description (for screen readers)" value={r.alt} maxLength={150} onChange={(e) => setRows((s) => s.map((x) => (x.id === r.id ? { ...x, alt: e.target.value } : x)))} onBlur={() => void save(r)} className={inputCls} />
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => void move(i, -1)} disabled={i === 0} aria-label="Move earlier" className="grid size-10 place-items-center rounded-md border border-slate-300 hover:border-ink disabled:opacity-40"><ChevronLeft className="size-4" aria-hidden /></button>
                  <button type="button" onClick={() => void move(i, 1)} disabled={i === rows.length - 1} aria-label="Move later" className="grid size-10 place-items-center rounded-md border border-slate-300 hover:border-ink disabled:opacity-40"><ChevronRight className="size-4" aria-hidden /></button>
                  <button type="button" onClick={() => void save({ ...r, published: !r.published })} className="ml-auto inline-flex h-10 items-center gap-2 rounded-md border border-slate-300 px-3 text-sm font-semibold hover:border-ink">
                    {r.published ? <><Eye className="size-4" aria-hidden />Shown</> : <><EyeOff className="size-4" aria-hidden />Hidden</>}
                  </button>
                  <button type="button" onClick={() => void remove(r)} aria-label="Delete photo" className="grid size-10 place-items-center rounded-md border border-slate-300 text-red-600 hover:border-red-600"><Trash2 className="size-4" aria-hidden /></button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
