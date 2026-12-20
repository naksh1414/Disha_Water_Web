import type { ReactNode } from "react";

// Small, safe renderer for the admin text editor: it builds React elements and never injects raw HTML,
// so nothing typed in the editor can run as script. Supports ## / ### headings, - and 1. lists,
// **bold**, *italic* and [text](https://link).
const SAFE_URL = /^(https?:\/\/|mailto:|tel:|\/)/i;

function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0, m: RegExpExecArray | null, n = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${n++}`;
    if (m[1] !== undefined) out.push(<strong key={k}>{inline(m[1], k)}</strong>);
    else if (m[2] !== undefined) out.push(<em key={k}>{inline(m[2], k)}</em>);
    else if (SAFE_URL.test(m[4])) out.push(<a key={k} href={m[4]} target={m[4].startsWith("/") ? undefined : "_blank"} rel="noopener noreferrer" className="font-semibold text-brand-600 underline">{m[3]}</a>);
    else out.push(m[0]);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function Markdown({ source, className = "" }: { source: string; className?: string }) {
  const lines = source.replace(/\r/g, "").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0, b = 0;
  while (i < lines.length) {
    const line = lines[i].trimEnd();
    if (!line.trim()) { i++; continue; }
    const key = `b${b++}`;
    const h = line.match(/^(#{2,3})\s+(.*)$/);
    if (h) {
      blocks.push(h[1].length === 2
        ? <h2 key={key} className="mt-8 text-2xl font-bold tracking-[-0.02em] text-ink">{inline(h[2], key)}</h2>
        : <h3 key={key} className="mt-6 text-xl font-bold tracking-[-0.01em] text-ink">{inline(h[2], key)}</h3>);
      i++; continue;
    }
    const ul = /^[-*]\s+/, ol = /^\d+[.)]\s+/;
    if (ul.test(line) || ol.test(line)) {
      const ordered = ol.test(line), re = ordered ? ol : ul, items: ReactNode[] = [];
      while (i < lines.length && re.test(lines[i].trim())) { items.push(<li key={`${key}-${i}`}>{inline(lines[i].trim().replace(re, ""), `${key}-${i}`)}</li>); i++; }
      blocks.push(ordered
        ? <ol key={key} className="mt-4 list-decimal space-y-1.5 pl-6 text-justify">{items}</ol>
        : <ul key={key} className="mt-4 list-disc space-y-1.5 pl-6 text-justify marker:text-brand-600">{items}</ul>);
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3}\s|[-*]\s|\d+[.)]\s)/.test(lines[i].trim())) para.push(lines[i++].trim());
    blocks.push(<p key={key} className="mt-4 text-justify">{inline(para.join(" "), key)}</p>);
  }
  return <div className={`leading-relaxed text-slate-700 ${className}`}>{blocks}</div>;
}
