"use client";
import { useState } from "react";
import { toast } from "sonner";

export default function ImageUpload({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setError("");
    const body = new FormData();
    body.set("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body });
    const json = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
    if (res.ok && json.url) { onChange(json.url); toast.success("Uploaded."); }
    else { setError(json.error ?? "Upload failed."); toast.error(json.error ?? "Upload failed."); }
    setBusy(false);
    e.target.value = "";
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="grid size-24 shrink-0 place-items-center overflow-hidden rounded-md border border-slate-200 bg-slate-50 text-xs text-slate-400">
        {/* plain img: preview of any uploaded or built-in path */}
        {value ? <img src={value} alt="" className="size-full object-cover" /> : "No image"}
      </div>
      <div>
        <label className="inline-flex h-10 cursor-pointer items-center rounded-md border border-slate-300 px-4 text-sm font-semibold hover:border-ink">
          {busy ? "Uploading..." : value ? "Replace image" : "Upload image"}
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} disabled={busy} className="sr-only" />
        </label>
        {value && <button type="button" onClick={() => onChange("")} className="ml-3 text-sm text-slate-500 hover:text-red-600">Remove</button>}
        <p className="mt-1.5 text-xs text-slate-500">JPEG, PNG or WebP, up to 5 MB.</p>
        {error && <p role="alert" className="mt-1.5 text-sm text-red-600">{error}</p>}
      </div>
    </div>
  );
}
