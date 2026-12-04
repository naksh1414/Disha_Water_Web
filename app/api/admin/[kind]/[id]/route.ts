import { guardWrite, parseBody, refreshSite, SINGULAR } from "@/lib/admin/api";
import { audit } from "@/lib/audit/log";
import { deleteOne, getOne, isKind, KINDS, updateOne } from "@/lib/content/store";

type Ctx = { params: Promise<{ kind: string; id: string }> };

export async function PATCH(request: Request, ctx: Ctx): Promise<Response> {
  const { kind, id } = await ctx.params;
  if (!isKind(kind)) return Response.json({ error: "Not found." }, { status: 404 });
  const auth = await guardWrite(request);
  if (auth instanceof Response) return auth;
  const body = await parseBody(request, KINDS[kind].schema);
  if ("error" in body) return body.error;
  try {
    if (!(await updateOne(kind, id, body.data))) return Response.json({ error: "Not found." }, { status: 404 });
    const label = String(body.data.title ?? body.data.category ?? body.data.name ?? "");
    await audit(request, auth, `${SINGULAR[kind]}_updated` as never, { type: SINGULAR[kind], id, label });
    refreshSite();
    return Response.json({ ok: true });
  } catch (err) {
    console.error("admin update failed:", err instanceof Error ? err.message : "unknown error");
    return Response.json({ error: "Could not save. Try again." }, { status: 500 });
  }
}

export async function DELETE(request: Request, ctx: Ctx): Promise<Response> {
  const { kind, id } = await ctx.params;
  if (!isKind(kind)) return Response.json({ error: "Not found." }, { status: 404 });
  const auth = await guardWrite(request);
  if (auth instanceof Response) return auth;
  try {
    const row = await getOne<Record<string, unknown>>(kind, id);
    if (!row || !(await deleteOne(kind, id))) return Response.json({ error: "Not found." }, { status: 404 });
    await audit(request, auth, `${SINGULAR[kind]}_deleted` as never, { type: SINGULAR[kind], id, label: String(row.title ?? row.category ?? row.name ?? "") });
    refreshSite();
    return Response.json({ ok: true });
  } catch (err) {
    console.error("admin delete failed:", err instanceof Error ? err.message : "unknown error");
    return Response.json({ error: "Could not delete. Try again." }, { status: 500 });
  }
}
