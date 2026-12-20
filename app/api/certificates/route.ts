import { getCertificatesPage } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export async function GET(request: Request): Promise<Response> {
  const q = new URL(request.url).searchParams;
  const limit = Math.min(Math.max(Number(q.get("limit")) || 12, 1), 24);
  return Response.json(await getCertificatesPage(q.get("cursor"), limit));
}
