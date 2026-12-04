import { guardWrite, parseBody, refreshSite, SINGULAR } from "@/lib/admin/api";
import { audit } from "@/lib/audit/log";
import { createOne, isKind, KINDS } from "@/lib/content/store";

export async function POST(request: Request, ctx: { params: Promise<{ kind: string }> }): Promise<Response> {
  const { kind } = await ctx.params;
  if (!isKind(kind)) return Response.json({ error: "Not found." }, { status: 404 });
  const auth = await guardWrite(request);
  if (auth instanceof Response) return auth;
  const body = await parseBody(request, KINDS[kind].schema);
  if ("error" in body) return body.error;
  try {
    const id = await createOne(kind, body.data);
    const label = String(body.data.title ?? body.data.category ?? body.data.name ?? "");
    await audit(request, auth, `${SINGULAR[kind]}_created` as never, { type: SINGULAR[kind], id, label });
    refreshSite();
    return Response.json({ id });
  } catch (err) {
    console.error("admin create failed:", err instanceof Error ? err.message : "unknown error");
    return Response.json({ error: "Could not save. Try again." }, { status: 500 });
  }
}
