import { NextResponse } from "next/server";
import { z } from "zod";
import { createSessionToken, SESSION_COOKIE, sessionCookieOptions } from "@/lib/auth/session";
import { findAdminById, setPasswordHash } from "@/lib/auth/admin-repo";
import { hashPassword, passwordPolicy, verifyPassword } from "@/lib/auth/password";
import { requireAdmin } from "@/lib/auth/require-admin";
import { audit } from "@/lib/audit/log";
import { hit } from "@/lib/rate-limit";
import { clientIp, isCrossOrigin } from "@/lib/request";

const schema = z.object({ current: z.string().min(1).max(1024), next: z.string().min(1).max(1024) });

export async function POST(request: Request): Promise<Response> {
  if (isCrossOrigin(request)) return Response.json({ error: "Cross-origin request refused." }, { status: 403 });
  const auth = await requireAdmin(request);
  if (auth instanceof Response) return auth;
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Enter your current and new password." }, { status: 400 });
  const { allowed } = await hit(`password:${clientIp(request.headers)}:${auth.adminId}`, 5, 15 * 60 * 1000);
  if (!allowed) return Response.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  const policy = passwordPolicy(parsed.data.next);
  if (policy) return Response.json({ error: policy }, { status: 400 });
  const admin = await findAdminById(auth.adminId);
  if (!admin || !(await verifyPassword(parsed.data.current, admin.passwordHash))) return Response.json({ error: "Current password is wrong." }, { status: 400 });
  await setPasswordHash(admin.id, await hashPassword(parsed.data.next));
  await audit(request, { adminId: admin.id, email: admin.email }, "password_changed");
  // This browser stays signed in with a fresh session; older ones are now invalid.
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await createSessionToken(admin.id), sessionCookieOptions);
  return res;
}
