import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

const FIELDS = ["name", "email", "phone", "company", "service", "message"] as const;
const MAX = { name: 100, email: 150, phone: 40, company: 150, service: 100, message: 4000 };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// shortcut: in-memory per-instance limit (resets on cold start), upgrade to a shared store if spam appears
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "Email service not configured" }, { status: 500 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const d = {} as Record<(typeof FIELDS)[number], string>;
  for (const f of FIELDS) {
    const v = body[f];
    d[f] = typeof v === "string" ? v.trim().slice(0, MAX[f]) : "";
  }
  if (!d.name || !d.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
    return NextResponse.json({ error: "Name, valid email and message are required" }, { status: 400 });
  }

  const rows = FIELDS.map((f) => `<tr><td style="padding:4px 12px 4px 0;color:#555"><b>${f}</b></td><td>${esc(d[f]).replace(/\n/g, "<br>")}</td></tr>`).join("");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL ?? `${SITE.short} Website <onboarding@resend.dev>`,
      to: [process.env.ENQUIRY_TO_EMAIL ?? SITE.email],
      reply_to: d.email,
      subject: `New website enquiry from ${d.name}`,
      html: `<table>${rows}</table>`,
    }),
  });
  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return NextResponse.json({ error: "Could not send" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
