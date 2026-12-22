import { revalidatePath } from "next/cache";
import { requireAdmin, type AdminSession } from "@/lib/auth/require-admin";
import { isCrossOrigin } from "@/lib/request";
import type { ZodType } from "zod";

export const SINGULAR = { products: "product", projects: "project", testimonials: "testimonial", certificates: "certificate", videos: "video", services: "service", industries: "industry", solutions: "solution", gallery: "photo" } as const;

// Shared preamble for every admin write: signed in, same origin.
export async function guardWrite(request: Request): Promise<AdminSession | Response> {
  if (isCrossOrigin(request)) return Response.json({ error: "Cross-origin request refused." }, { status: 403 });
  return requireAdmin(request);
}

export async function parseBody<T>(request: Request, schema: ZodType<T>): Promise<{ data: T } | { error: Response }> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return { error: Response.json({ error: "Invalid request." }, { status: 400 }) };
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const i = parsed.error.issues[0];
    return { error: Response.json({ error: `${i.path.join(".") || "Form"}: ${i.message}` }, { status: 400 }) };
  }
  return { data: parsed.data };
}

// Public pages are dynamic, but this also clears any cached copies after an admin change.
export const refreshSite = () => revalidatePath("/", "layout");
