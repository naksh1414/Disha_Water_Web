"use client";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import HtmlContent from "@/components/HtmlContent";
import { ImagePlus, Bold, Heading2, Heading3, Italic, Link2, Link2Off, List, ListOrdered, Pilcrow, Redo2, RemoveFormatting, Underline, Undo2 } from "lucide-react";

// shortcut: uses the browser's built-in editing commands (document.execCommand), which are deprecated but work in every browser; swap for TipTap if they are ever removed.
type Cmd = { label: string; icon: typeof Bold; run: () => void; state?: string };

const looksLikeHtml = (s: string) => /<[a-z][\s\S]*>/i.test(s);
const toHtml = (s: string) => (looksLikeHtml(s) ? s : s.split(/\n{2,}/).filter(Boolean).map((p) => `<p>${p.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</p>`).join(""));

export default function RichTextEditor({ value, onChange }: { value: string; onChange: (html: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Record<string, boolean>>({});
  const [block, setBlock] = useState("p");
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [html, setHtml] = useState(value);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  // Set the content once: re-setting it on every change would move the cursor.
  useEffect(() => {
    if (ref.current) ref.current.innerHTML = toHtml(value);
    document.execCommand("styleWithCSS", false, "false");
    document.execCommand("defaultParagraphSeparator", false, "p");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const sync = () => {
      const sel = window.getSelection();
      if (!sel || !ref.current?.contains(sel.anchorNode)) return;
      setActive({ bold: document.queryCommandState("bold"), italic: document.queryCommandState("italic"), underline: document.queryCommandState("underline"), insertUnorderedList: document.queryCommandState("insertUnorderedList"), insertOrderedList: document.queryCommandState("insertOrderedList") });
      setBlock((document.queryCommandValue("formatBlock") || "p").toLowerCase().replace(/[<>]/g, ""));
    };
    document.addEventListener("selectionchange", sync);
    return () => document.removeEventListener("selectionchange", sync);
  }, []);

  const exec = (cmd: string, arg?: string) => {
    ref.current?.focus();
    document.execCommand(cmd, false, arg);
    if (ref.current) { onChange(ref.current.innerHTML); setHtml(ref.current.innerHTML); }
  };

  async function addImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true); setErr("");
    const body = new FormData();
    body.set("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body });
    const json = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
    setUploading(false);
    if (res.ok && json.url) exec("insertImage", json.url);
    else { setErr(json.error ?? "Upload failed."); toast.error(json.error ?? "Upload failed."); }
  }
  // Toggling a heading that is already applied turns it back into a normal paragraph.
  const heading = (tag: "h2" | "h3") => exec("formatBlock", block === tag ? "p" : tag);
  const link = () => {
    const url = window.prompt("Link address (https://...)", "https://");
    if (url && /^(https?:\/\/|mailto:|tel:)/i.test(url.trim())) exec("createLink", url.trim());
  };

  const cmds: Cmd[] = [
    { label: "Undo", icon: Undo2, run: () => exec("undo") },
    { label: "Redo", icon: Redo2, run: () => exec("redo") },
    { label: "Bold", icon: Bold, run: () => exec("bold"), state: "bold" },
    { label: "Italic", icon: Italic, run: () => exec("italic"), state: "italic" },
    { label: "Underline", icon: Underline, run: () => exec("underline"), state: "underline" },
    { label: "Heading", icon: Heading2, run: () => heading("h2"), state: "h2" },
    { label: "Sub-heading", icon: Heading3, run: () => heading("h3"), state: "h3" },
    { label: "Normal text", icon: Pilcrow, run: () => exec("formatBlock", "p") },
    { label: "Bullet list", icon: List, run: () => exec("insertUnorderedList"), state: "insertUnorderedList" },
    { label: "Numbered list", icon: ListOrdered, run: () => exec("insertOrderedList"), state: "insertOrderedList" },
    { label: "Add link", icon: Link2, run: link },
    { label: "Remove link", icon: Link2Off, run: () => exec("unlink") },
    { label: "Insert image", icon: ImagePlus, run: () => fileRef.current?.click() },
    { label: "Clear formatting", icon: RemoveFormatting, run: () => exec("removeFormat") },
  ];
  const on = (c: Cmd) => (c.state === "h2" || c.state === "h3" ? block === c.state : !!(c.state && active[c.state]));

  return (
    <div className="rounded-md border border-slate-300 bg-white focus-within:border-brand-600 focus-within:ring-2 focus-within:ring-brand-600/20">
      <div role="tablist" className="flex gap-1 border-b border-slate-200 px-2 pt-2">
        {(["write", "preview"] as const).map((t) => (
          <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => { if (t === "preview" && ref.current) setHtml(ref.current.innerHTML); setTab(t); }}
            className={`rounded-t-md px-4 py-2 text-sm font-semibold capitalize ${tab === t ? "bg-brand-50 text-brand-700" : "text-slate-500 hover:text-ink"}`}>{t}</button>
        ))}
      </div>
      <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={addImage} className="sr-only" tabIndex={-1} aria-hidden />
      <div hidden={tab !== "write"}>
        <div role="toolbar" aria-label="Text formatting" className="flex flex-wrap gap-1 border-b border-slate-200 p-2">
          {cmds.map((c) => (
            // onMouseDown keeps the text selected while a button is pressed
            <button key={c.label} type="button" title={c.label} aria-label={c.label} aria-pressed={c.state ? on(c) : undefined} disabled={c.label === "Insert image" && uploading} onMouseDown={(e) => { e.preventDefault(); c.run(); }}
              className={`grid size-9 place-items-center rounded-md border ${on(c) ? "border-brand-600 bg-brand-50 text-brand-700" : "border-transparent text-slate-700 hover:border-slate-300"}`}>
              <c.icon className="size-4" aria-hidden />
            </button>
          ))}
          {uploading && <span className="self-center px-2 text-sm text-slate-500">Uploading image...</span>}
        </div>
        {err && <p role="alert" className="px-4 pt-2 text-sm text-red-600">{err}</p>}
        <div ref={ref} contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label="Details"
          onInput={(e) => { onChange(e.currentTarget.innerHTML); setHtml(e.currentTarget.innerHTML); }}
          onPaste={(e) => { e.preventDefault(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain")); }}
          className="rich min-h-72 px-4 pb-4 outline-none [&_img]:my-4 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-md" />
      </div>
      {tab === "preview" && (
        <div className="min-h-72 p-4">
          {html.trim() ? <HtmlContent html={html} className="text-lg" /> : <p className="text-slate-500">Nothing to preview yet.</p>}
          <p className="mt-6 border-t border-slate-200 pt-3 text-xs text-slate-500">This is how the text looks on the website.</p>
        </div>
      )}
    </div>
  );
}
