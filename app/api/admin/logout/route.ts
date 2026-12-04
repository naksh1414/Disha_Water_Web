import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/require-admin";
import { SESSION_COOKIE } from "@/lib/auth/session";
import { audit } from "@/lib/audit/log";
import { isCrossOrigin } from "@/lib/request";

export async function POST(request: Request): Promise<Response> {
  if (isCrossOrigin(request)) return Response.json({ error: "Cross-origin request refused." }, { status: 403 });
  const auth = await requireAdmin(request);
  if (auth instanceof Response) return auth;
  await audit(request, { adminId: auth.adminId, email: auth.email }, "logout");
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
