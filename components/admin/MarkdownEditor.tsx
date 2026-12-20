"use client";
import { useRef, useState } from "react";
import { Bold, Italic, Heading2, Heading3, List, ListOrdered, Link2 } from "lucide-react";
import Markdown from "@/components/Markdown";
import { inputCls } from "./ui";

// Text editor with a toolbar: buttons add the formatting marks around the selected text, and Preview shows the result.
export default function MarkdownEditor({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [preview, setPreview] = useState(false);

  function wrap(before: string, after = before, placeholder = "text") {
    const el = ref.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const sel = value.slice(s, e) || placeholder;
    onChange(value.slice(0, s) + before + sel + after + value.slice(e));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + before.length, s + before.length + sel.length); });
  }
  function prefix(mark: string, placeholder: string) {
    const el = ref.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const from = value.lastIndexOf("\n", s - 1) + 1;
    const block = (value.slice(from, e) || placeholder).split("\n").map((l, i) => `${mark.replace("#", String(i + 1))}${l}`).join("\n");
    onChange(value.slice(0, from) + block + value.slice(e));
    requestAnimationFrame(() => el.focus());
  }

  const tool = "grid size-9 place-items-center rounded-md border border-slate-300 bg-white hover:border-ink";
  const tab = (on: boolean) => `rounded-md px-3 py-1.5 text-sm font-semibold ${on ? "bg-ink text-white" : "text-slate-600 hover:text-ink"}`;
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <button type="button" className={tool} aria-label="Bold" onClick={() => wrap("**")}><Bold className="size-4" aria-hidden /></button>
        <button type="button" className={tool} aria-label="Italic" onClick={() => wrap("*")}><Italic className="size-4" aria-hidden /></button>
        <button type="button" className={tool} aria-label="Heading" onClick={() => prefix("## ", "Heading")}><Heading2 className="size-4" aria-hidden /></button>
        <button type="button" className={tool} aria-label="Sub-heading" onClick={() => prefix("### ", "Sub-heading")}><Heading3 className="size-4" aria-hidden /></button>
        <button type="button" className={tool} aria-label="Bullet list" onClick={() => prefix("- ", "Point")}><List className="size-4" aria-hidden /></button>
        <button type="button" className={tool} aria-label="Numbered list" onClick={() => prefix("#. ", "Point")}><ListOrdered className="size-4" aria-hidden /></button>
        <button type="button" className={tool} aria-label="Link" onClick={() => wrap("[", "](https://)", "link text")}><Link2 className="size-4" aria-hidden /></button>
        <span className="ml-auto flex gap-1"><button type="button" className={tab(!preview)} onClick={() => setPreview(false)}>Write</button><button type="button" className={tab(preview)} onClick={() => setPreview(true)}>Preview</button></span>
      </div>
      {preview
        ? <div className="min-h-64 rounded-xl border border-slate-300 bg-white px-4 pb-4"><Markdown source={value || "Nothing to preview yet."} /></div>
        : <textarea id={id} ref={ref} rows={14} value={value} maxLength={20000} onChange={(e) => onChange(e.target.value)} className={`${inputCls} font-mono text-sm`} placeholder={"## Advantages\n- Low running cost\n- Easy to maintain"} />}
    </div>
  );
}
