import { z } from "zod";
import { guardWrite, parseBody } from "@/lib/admin/api";
import { audit } from "@/lib/audit/log";
import { setEnquiryRead } from "@/lib/enquiries/repo";

export async function PATCH(request: Request, ctx: { params: Promise<{ id: string }> }): Promise<Response> {
  const auth = await guardWrite(request);
  if (auth instanceof Response) return auth;
  const body = await parseBody(request, z.object({ read: z.boolean() }));
  if ("error" in body) return body.error;
  const { id } = await ctx.params;
  if (!(await setEnquiryRead(id, body.data.read))) return Response.json({ error: "Not found." }, { status: 404 });
  await audit(request, auth, "enquiry_updated", { type: "enquiry", id, label: body.data.read ? "marked read" : "marked new" });
  return Response.json({ ok: true });
}
