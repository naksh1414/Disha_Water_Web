import type { ReactNode } from "react";

// Shows text written in the admin editor. It rebuilds the saved HTML as React elements from an allow-list of tags,
// so a script, an event handler or an unknown tag in the saved text can never run: they are dropped or shown as plain text.
const ALLOWED = new Set(["p", "div", "br", "b", "strong", "i", "em", "u", "h2", "h3", "ul", "ol", "li", "a", "span", "img"]);
const SAFE_URL = /^(https?:\/\/|mailto:|tel:|\/)/i;
const SAFE_SRC = /^(https:\/\/|\/)/i;
const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s: string) => s.replace(/&(#\d+|#x[\da-f]+|[a-z]+);/gi, (m, e: string) => (e[0] === "#" ? String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : ENTITIES[e.toLowerCase()] ?? m));

type El = { tag: string; href?: string; src?: string; alt?: string; kids: (El | string)[] };

function parse(html: string): El {
  const root: El = { tag: "root", kids: [] };
  const stack = [root];
  const re = /<(\/?)([a-z][a-z0-9]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|<!--[\s\S]*?-->|([^<]+|<)/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const top = stack[stack.length - 1];
    if (m[4] !== undefined) { top.kids.push(decode(m[4])); continue; }
    if (!m[2]) continue;
    const tag = m[2].toLowerCase();
    if (!ALLOWED.has(tag) && !/^(script|style)$/.test(tag)) continue;
    if (m[1]) {
      const at = stack.map((e) => e.tag).lastIndexOf(tag);
      if (at > 0) stack.length = at;
      continue;
    }
    if (/^(script|style)$/.test(tag)) { // drop the element together with its text
      const end = html.toLowerCase().indexOf(`</${tag}`, re.lastIndex);
      re.lastIndex = end < 0 ? html.length : end;
      continue;
    }
    const el: El = { tag, kids: [] };
    if (tag === "a") { const href = m[3].match(/href\s*=\s*(?:"([^"]*)"|'([^']*)')/i); const url = decode(href?.[1] ?? href?.[2] ?? ""); if (SAFE_URL.test(url)) el.href = url; }
    if (tag === "img") {
      const attrs = m[3];
      const attr = (n: string) => { const a = attrs.match(new RegExp(`${n}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i")); return decode(a?.[1] ?? a?.[2] ?? ""); };
      const src = attr("src");
      if (SAFE_SRC.test(src)) { el.src = src; el.alt = attr("alt"); top.kids.push(el); }
      continue;
    }
    top.kids.push(el);
    if (tag !== "br") stack.push(el);
  }
  return root;
}

function build(el: El | string, key: string): ReactNode {
  if (typeof el === "string") return el;
  const kids = el.kids.map((k, i) => build(k, `${key}.${i}`));
  switch (el.tag) {
    case "br": return <br key={key} />;
    case "img": return el.src ? /* eslint-disable-next-line @next/next/no-img-element */ <img key={key} src={el.src} alt={el.alt ?? ""} loading="lazy" className="my-4 h-auto max-w-full rounded-md" /> : null;
    case "b": case "strong": return <strong key={key}>{kids}</strong>;
    case "i": case "em": return <em key={key}>{kids}</em>;
    case "u": return <u key={key}>{kids}</u>;
    case "a": return el.href ? <a key={key} href={el.href} target={el.href.startsWith("/") ? undefined : "_blank"} rel="noopener noreferrer">{kids}</a> : <span key={key}>{kids}</span>;
    case "span": return <span key={key}>{kids}</span>;
    case "root": return <>{kids}</>;
    default: { const Tag = el.tag as "p" | "div" | "h2" | "h3" | "ul" | "ol" | "li"; return <Tag key={key}>{kids}</Tag>; }
  }
}

// Text saved before the editor existed has no tags: show each blank-line-separated block as a paragraph.
const asHtml = (s: string) => (/<[a-z][\s\S]*>/i.test(s) ? s : s.split(/\n{2,}/).map((p) => `<p>${p.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</p>`).join(""));

export default function HtmlContent({ html, className = "" }: { html: string; className?: string }) {
  return <div className={`rich ${className}`.trim()}>{build(parse(asHtml(html)), "r")}</div>;
}
