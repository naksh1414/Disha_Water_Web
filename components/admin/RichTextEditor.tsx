"use client";
import { useEffect, useRef, useState } from "react";
import { Bold, Heading2, Heading3, Italic, Link2, Link2Off, List, ListOrdered, Pilcrow, Redo2, RemoveFormatting, Underline, Undo2 } from "lucide-react";

// shortcut: uses the browser's built-in editing commands (document.execCommand), which are deprecated but work in every browser; swap for TipTap if they are ever removed.
type Cmd = { label: string; icon: typeof Bold; run: () => void; state?: string };

const looksLikeHtml = (s: string) => /<[a-z][\s\S]*>/i.test(s);
const toHtml = (s: string) => (looksLikeHtml(s) ? s : s.split(/\n{2,}/).filter(Boolean).map((p) => `<p>${p.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</p>`).join(""));

export default function RichTextEditor({ value, onChange }: { value: string; onChange: (html: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Record<string, boolean>>({});
  const [block, setBlock] = useState("p");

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
    if (ref.current) onChange(ref.current.innerHTML);
  };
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
    { label: "Clear formatting", icon: RemoveFormatting, run: () => exec("removeFormat") },
  ];
  const on = (c: Cmd) => (c.state === "h2" || c.state === "h3" ? block === c.state : !!(c.state && active[c.state]));

  return (
    <div className="rounded-xl border border-slate-300 bg-white focus-within:border-brand-600 focus-within:ring-2 focus-within:ring-brand-600/20">
      <div role="toolbar" aria-label="Text formatting" className="flex flex-wrap gap-1 border-b border-slate-200 p-2">
        {cmds.map((c) => (
          // onMouseDown keeps the text selected while a button is pressed
          <button key={c.label} type="button" title={c.label} aria-label={c.label} aria-pressed={c.state ? on(c) : undefined} onMouseDown={(e) => { e.preventDefault(); c.run(); }}
            className={`grid size-9 place-items-center rounded-md border ${on(c) ? "border-brand-600 bg-brand-50 text-brand-700" : "border-transparent text-slate-700 hover:border-slate-300"}`}>
            <c.icon className="size-4" aria-hidden />
          </button>
        ))}
      </div>
      <div ref={ref} contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label="Full details"
        onInput={(e) => onChange(e.currentTarget.innerHTML)}
        onPaste={(e) => { e.preventDefault(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain")); }}
        className="rich min-h-72 px-4 pb-4 outline-none" />
    </div>
  );
}
