import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import HtmlContent from "./HtmlContent";

const html = (s: string) => renderToStaticMarkup(createElement(HtmlContent, { html: s }));

describe("HtmlContent", () => {
  it("keeps formatting tags", () => {
    expect(html("<h2>Hi</h2><p><b>a</b> <i>b</i> <u>c</u></p><ul><li>x</li></ul>")).toBe('<div class="rich"><h2>Hi</h2><p><strong>a</strong> <em>b</em> <u>c</u></p><ul><li>x</li></ul></div>');
  });
  it("drops scripts, event handlers and unsafe links", () => {
    const out = html('<p onclick="x()">a</p><script>alert(1)</script><img src=x onerror=alert(1)><a href="javascript:alert(1)">l</a><a href="https://ok.com">k</a>');
    expect(out).not.toMatch(/script|alert|onclick|onerror|javascript|<img/i);
    expect(out).toContain('href="https://ok.com"');
  });
  it("shows escaped text as text and treats old plain text as paragraphs", () => {
    expect(html("<p>&lt;script&gt;</p>")).toContain("<p>&lt;script&gt;</p>");
    expect(html("one\n\ntwo")).toContain("<p>one</p><p>two</p>");
  });
  it("keeps safe images and drops unsafe ones", () => {
    const out = html('<img src="/uploads/a.png" alt="x"><img src="javascript:alert(1)"><img src="data:image/png;base64,AA"><img src="https://cdn.example.com/b.webp" onerror="x()">');
    expect(out).toContain('src="/uploads/a.png"');
    expect(out).toContain('src="https://cdn.example.com/b.webp"');
    expect(out).not.toMatch(/javascript|data:|onerror/i);
  });
});
