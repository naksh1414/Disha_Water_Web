import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiries/schema";
import { saveEnquiry } from "@/lib/enquiries/repo";
import { getSettings } from "@/lib/content/store";
import { recordEvent } from "@/lib/events/repo";
import { hasDb } from "@/lib/db/mongo";
import { deviceType, visitorHash } from "@/lib/events/visitor";
import { hit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/request";
import { SITE } from "@/lib/site";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Visitor sees success when the enquiry was saved OR emailed; only when both fail is it an error.
export async function POST(req: Request) {
  const ip = clientIp(req.headers);
  let limitedOut = false;
  try {
    limitedOut = !(await hit(`enquiry:${ip}`, 5, 60_000)).allowed;
  } catch {
    // no database: fall through, email delivery still works
  }
  if (limitedOut) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Name, valid email and message are required" }, { status: 400 });
  const d = parsed.data;

  const savedId = await saveEnquiry(d);

  let emailed = false;
  const key = process.env.RESEND_API_KEY;
  if (key) {
    const rows = (["name", "email", "phone", "company", "service", "message", "source"] as const)
      .map((f) => `<tr><td style="padding:4px 12px 4px 0;color:#555"><b>${f}</b></td><td>${esc(String(d[f])).replace(/\n/g, "<br>")}</td></tr>`)
      .join("");
    try {
      const to = process.env.ENQUIRY_TO_EMAIL ?? (await getSettings()).email ?? SITE.email;
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM_EMAIL ?? `${SITE.short} Website <onboarding@resend.dev>`,
          to: [to],
          reply_to: d.email,
          subject: `New website enquiry from ${d.name}`,
          html: `<table>${rows}</table>`,
        }),
      });
      emailed = res.ok;
      if (!res.ok) console.error("Resend error", res.status, await res.text());
    } catch (err) {
      console.error("Resend request failed:", err instanceof Error ? err.message : "unknown error");
    }
  }

  if (!savedId && !emailed) return NextResponse.json({ error: "Could not send" }, { status: 502 });

  if (savedId && hasDb()) {
    const ua = req.headers.get("user-agent") ?? "";
    recordEvent({ type: "enquiry_sent", visitorHash: visitorHash(ip, ua, new Date().toISOString().slice(0, 10), process.env.SESSION_SECRET ?? ""), device: deviceType(ua) }).catch(() => {});
  }
  return NextResponse.json({ ok: true });
}
