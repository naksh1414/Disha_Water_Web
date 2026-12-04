import { guardWrite, parseBody, refreshSite } from "@/lib/admin/api";
import { audit } from "@/lib/audit/log";
import { settingsSchema } from "@/lib/content/schemas";
import { saveSettings } from "@/lib/content/store";

export async function PUT(request: Request): Promise<Response> {
  const auth = await guardWrite(request);
  if (auth instanceof Response) return auth;
  const body = await parseBody(request, settingsSchema);
  if ("error" in body) return body.error;
  try {
    await saveSettings(body.data);
    await audit(request, auth, "settings_updated", { type: "settings", label: "Site numbers and contact details" });
    refreshSite();
    return Response.json({ ok: true });
  } catch (err) {
    console.error("admin settings failed:", err instanceof Error ? err.message : "unknown error");
    return Response.json({ error: "Could not save. Try again." }, { status: 500 });
  }
}
