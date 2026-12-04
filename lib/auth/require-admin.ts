import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { findAdminById } from "@/lib/auth/admin-repo";
import { readSessionToken, SESSION_COOKIE } from "@/lib/auth/session";

export type AdminSession = { adminId: string; email: string };

// The cookie only proves who someone is; the admin is re-read from the database on every request.
export async function resolve(token: string | undefined): Promise<AdminSession | null> {
  const session = await readSessionToken(token);
  if (!session) return null;
  const admin = await findAdminById(session.adminId);
  // A password change ends every session issued before it (a stolen cookie stops working).
  if (!admin || session.issuedAt < admin.passwordChangedAt) return null;
  return { adminId: admin.id, email: admin.email };
}

export const cookieFrom = (request: Request, name = SESSION_COOKIE): string | undefined =>
  request.headers.get("cookie")?.split(";").map((c) => c.trim()).find((c) => c.startsWith(`${name}=`))?.slice(name.length + 1);

// Every /api/admin/* route calls this first; middleware is not the only gate.
export async function requireAdmin(request: Request): Promise<AdminSession | Response> {
  const admin = await resolve(cookieFrom(request));
  return admin ?? Response.json({ error: "Not signed in." }, { status: 401 });
}

// For admin server pages and the layout.
export async function requireAdminPage(): Promise<AdminSession> {
  const admin = await resolve((await cookies()).get(SESSION_COOKIE)?.value);
  if (!admin) redirect("/admin/login");
  return admin;
}

export async function currentAdmin(): Promise<AdminSession | null> {
  return resolve((await cookies()).get(SESSION_COOKIE)?.value);
}
