"use client";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import ImageUpload from "./ImageUpload";
import PdfUpload from "./PdfUpload";
import VideoUpload from "./VideoUpload";
import RichTextEditor from "./RichTextEditor";
import ListEditor from "./ListEditor";
import { inputCls, Panel } from "./ui";
import Button from "@/components/Button";

export type FieldSpec =
  | { name: string; label: string; type: "text" | "textarea" | "number"; help?: string; max?: number }
  | { name: string; label: string; type: "select"; options: { value: string; label: string }[]; help?: string }
  | { name: string; label: string; type: "image" | "pdf" | "video" | "richtext" | "checkbox"; help?: string }
  | { name: string; label: string; type: "list"; placeholder?: string; addLabel?: string; help?: string };

// One form for products, projects and testimonials: fields are described in lib/admin/fields.ts.
export default function ResourceForm({ kind, id, initial, fields, backHref, noun }: { kind: string; id?: string; initial: Record<string, unknown>; fields: FieldSpec[]; backHref: string; noun: string }) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, unknown>>(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (name: string, v: unknown) => setValues((s) => ({ ...s, [name]: v }));

  async function send(method: "POST" | "PATCH" | "DELETE") {
    setBusy(true);
    setError("");
    const res = await fetch(`/api/admin/${kind}${id ? `/${id}` : ""}`, { method, headers: { "content-type": "application/json" }, body: method === "DELETE" ? undefined : JSON.stringify(values) });
    if (res.ok) {
      toast.success(method === "DELETE" ? `${noun} deleted.` : method === "POST" ? `${noun} added.` : "Changes saved.");
      router.push(backHref);
      router.refresh();
      return;
    }
    const msg = ((await res.json().catch(() => null)) as { error?: string } | null)?.error ?? "Something went wrong.";
    setError(msg);
    toast.error(msg);
    setBusy(false);
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); void send(id ? "PATCH" : "POST"); }}>
      <Panel className="space-y-6">
        {fields.map((f) => (
          <div key={f.name}>
            <label htmlFor={f.name} className="block text-sm font-semibold">{f.label}</label>
            {f.help && <p className="mt-0.5 text-sm text-slate-500">{f.help}</p>}
            <div className="mt-2">
              {f.type === "text" && <input id={f.name} value={String(values[f.name] ?? "")} maxLength={f.max ?? 150} onChange={(e) => set(f.name, e.target.value)} className={inputCls} />}
              {f.type === "textarea" && <textarea id={f.name} rows={5} value={String(values[f.name] ?? "")} maxLength={f.max ?? 4000} onChange={(e) => set(f.name, e.target.value)} className={inputCls} />}
              {f.type === "number" && <input id={f.name} type="number" min={0} max={10000} value={Number(values[f.name] ?? 0)} onChange={(e) => set(f.name, Number(e.target.value))} className={`${inputCls} max-w-40`} />}
              {f.type === "select" && (
                <select id={f.name} value={String(values[f.name] ?? "")} onChange={(e) => set(f.name, e.target.value)} className={inputCls}>
                  {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              )}
              {f.type === "image" && <ImageUpload value={String(values[f.name] ?? "")} onChange={(v) => set(f.name, v)} />}
              {f.type === "richtext" && <RichTextEditor value={String(values[f.name] ?? "")} onChange={(v) => set(f.name, v)} />}
              {f.type === "pdf" && <PdfUpload value={String(values[f.name] ?? "")} onChange={(v) => set(f.name, v)} />}
              {f.type === "video" && <VideoUpload id={f.name} value={String(values[f.name] ?? "")} onChange={(v) => set(f.name, v)} />}
              {f.type === "checkbox" && (
                <label className="inline-flex items-center gap-3">
                  <input id={f.name} type="checkbox" checked={values[f.name] === true} onChange={(e) => set(f.name, e.target.checked)} className="size-5 accent-brand-600" />
                  <span className="text-sm">Shown on the website</span>
                </label>
              )}
              {f.type === "list" && <ListEditor value={(values[f.name] as string[]) ?? []} onChange={(v) => set(f.name, v)} placeholder={f.placeholder} addLabel={f.addLabel} />}
            </div>
          </div>
        ))}
        {error && <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
          <Button type="submit" size="lg" disabled={busy}>{busy ? "Saving..." : id ? "Save changes" : `Add ${noun}`}</Button>
          <Button href={backHref} variant="outline" size="lg">Cancel</Button>
          {id && (
            <button type="button" disabled={busy} onClick={() => { if (confirm(`Delete this ${noun}? This cannot be undone.`)) void send("DELETE"); }} className="ml-auto text-sm font-semibold text-red-600 hover:underline disabled:opacity-50">Delete {noun}</button>
          )}
        </div>
      </Panel>
    </form>
  );
}
