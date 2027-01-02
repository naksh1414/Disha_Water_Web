import { randomUUID } from "node:crypto"
import { AwsClient } from "aws4fetch"
import { requireAdmin } from "@/lib/auth/require-admin"
import { isCrossOrigin } from "@/lib/request"
import { validateVideoRequest } from "@/lib/uploads/video"

// Returns a presigned R2 PUT URL so the browser uploads the (large) video straight to R2, not through this server.
// shortcut: R2 presigned PUTs cannot enforce a size cap, so the 500 MB limit is checked here and in the browser only; admin-only route.
export async function POST(request: Request): Promise<Response> {
  const auth = await requireAdmin(request)
  if (auth instanceof Response) return auth
  if (isCrossOrigin(request)) return Response.json({ error: "Cross-origin request refused." }, { status: 403 })

  const { R2_ACCOUNT_ID: account, R2_ACCESS_KEY_ID: keyId, R2_SECRET_ACCESS_KEY: secret, R2_BUCKET: bucket, R2_PUBLIC_URL: publicUrl } = process.env
  if (!(account && keyId && secret && bucket && publicUrl) || /r2\.cloudflarestorage\.com/.test(publicUrl)) {
    console.error("admin video upload: R2_* settings are missing or R2_PUBLIC_URL is not a public address")
    return Response.json({ error: "Video upload needs the R2 storage settings (with a public bucket address) on the server." }, { status: 503 })
  }

  const body = (await request.json().catch(() => null)) as { type?: unknown; size?: unknown } | null
  const result = validateVideoRequest({ type: String(body?.type ?? ""), size: Number(body?.size) })
  if (!result.ok) return Response.json({ error: result.error }, { status: 400 })

  // Server-chosen name: the client filename never reaches the storage path.
  const key = `videos/${randomUUID()}.${result.ext}`
  const client = new AwsClient({ accessKeyId: keyId, secretAccessKey: secret, service: "s3", region: "auto" })
  const target = new URL(`https://${account}.r2.cloudflarestorage.com/${bucket}/${key}`)
  target.searchParams.set("X-Amz-Expires", "900")
  const signed = await client.sign(new Request(target, { method: "PUT", headers: { "content-type": String(body!.type) } }), { aws: { signQuery: true } })
  return Response.json({ uploadUrl: signed.url, url: `${publicUrl.replace(/\/$/, "")}/${key}` })
}
