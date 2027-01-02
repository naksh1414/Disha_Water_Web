"use client";
import { useState } from "react";
import { toast } from "sonner";
import { inputCls } from "./ui";
import { MAX_VIDEO_BYTES, VIDEO_TYPES } from "@/lib/uploads/video";

// Uploads the file straight to R2 with a presigned URL (XHR for progress), then stores its public URL. A YouTube link can be pasted instead.
export default function VideoUpload({ id, value, onChange }: { id: string; value: string; onChange: (url: string) => void }) {
  const [pct, setPct] = useState<number | null>(null);
  const [error, setError] = useState("");

  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    const fail = (m: string) => { setError(m); toast.error(m); setPct(null); };
    if (!VIDEO_TYPES[file.type]) return fail("Use an MP4, WebM or MOV video.");
    if (file.size > MAX_VIDEO_BYTES) return fail("The video must be 500 MB or smaller.");
    setPct(0);
    const res = await fetch("/api/admin/upload/video", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ type: file.type, size: file.size }) });
    const json = (await res.json().catch(() => ({}))) as { uploadUrl?: string; url?: string; error?: string };
    if (!res.ok || !json.uploadUrl || !json.url) return fail(json.error ?? "Could not start the upload.");
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", json.uploadUrl);
    xhr.setRequestHeader("content-type", file.type);
    xhr.upload.onprogress = (ev) => ev.lengthComputable && setPct(Math.round((ev.loaded / ev.total) * 100));
    xhr.onerror = () => fail("Upload failed. Check the R2 bucket's CORS settings allow PUT from this site.");
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) { onChange(json.url!); setPct(null); toast.success("Uploaded."); }
      else fail(`Upload failed (${xhr.status}).`);
    };
    xhr.send(file);
  }

  const busy = pct !== null;
  return (
    <div className="space-y-3">
      <input id={id} value={value} maxLength={200} onChange={(e) => onChange(e.target.value)} placeholder="Uploaded video address or YouTube link" className={inputCls} />
      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex h-10 cursor-pointer items-center rounded-md border border-slate-300 px-4 text-sm font-semibold hover:border-ink">
          {busy ? `Uploading ${pct}%` : "Upload video file"}
          <input type="file" accept="video/mp4,video/webm,video/quicktime" onChange={pick} disabled={busy} className="sr-only" />
        </label>
        {busy && <progress value={pct} max={100} className="h-2 w-40" aria-label="Upload progress" />}
      </div>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
