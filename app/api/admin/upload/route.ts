import { randomUUID } from "node:crypto"
import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import { AwsClient } from "aws4fetch"
import { requireAdmin } from "@/lib/auth/require-admin"
import { isCrossOrigin } from "@/lib/request"
import { UPLOAD_DIR } from "@/lib/uploads/dir"
import { CONTENT_TYPE, MAX_COVER_BYTES, MAX_PDF_BYTES, validateCover, validatePdf } from "@/lib/uploads/validate"

// shortcut: Vercel caps function request bodies at 4.5 MB, so larger files fail on Vercel before this runs;
// switch to presigned direct-to-R2 uploads if bigger PDFs or images are needed.
export async function POST(request: Request): Promise<Response> {
  const auth = await requireAdmin(request)
  if (auth instanceof Response) return auth
  if (isCrossOrigin(request)) return Response.json({ error: "Cross-origin request refused." }, { status: 403 })

  const { R2_ACCOUNT_ID: account, R2_ACCESS_KEY_ID: keyId, R2_SECRET_ACCESS_KEY: secret, R2_BUCKET: bucket, R2_PUBLIC_URL: publicUrl } = process.env
  const r2 = !!(account && keyId && secret && bucket && publicUrl)
  // Without R2 settings, files go to the disk folder in UPLOAD_DIR (a mounted volume when self-hosting) or, in `next dev`, public/uploads.
  const local = !r2 && (process.env.NODE_ENV === "development" || !!process.env.UPLOAD_DIR)
  if (!r2 && !local) {
    console.error("admin upload: R2_* environment variables are not set")
    return Response.json(
      { error: "Uploads are not set up: the R2 storage settings are missing on the server." },
      { status: 503 },
    )
  }

  if (r2 && /r2\.cloudflarestorage\.com/.test(publicUrl!)) {
    console.error("admin upload: R2_PUBLIC_URL is the private S3 endpoint, not a public URL")
    return Response.json({ error: "R2_PUBLIC_URL must be the bucket's public address (r2.dev or custom domain), not the cloudflarestorage.com one." }, { status: 503 })
  }

  const pdf = new URL(request.url).searchParams.get("type") === "pdf"
  // Refuse an oversized body before buffering it (multipart overhead allowed).
  if (Number(request.headers.get("content-length")) > (pdf ? MAX_PDF_BYTES : MAX_COVER_BYTES) + 64 * 1024) {
    return Response.json({ error: pdf ? "The PDF must be 20 MB or smaller." : "The image must be 5 MB or smaller." }, { status: 413 })
  }

  let file: FormDataEntryValue | null
  try {
    file = (await request.formData()).get("file")
  } catch {
    return Response.json({ error: "Invalid upload." }, { status: 400 })
  }
  if (!(file instanceof File)) return Response.json({ error: "Choose an image to upload." }, { status: 400 })

  const bytes = new Uint8Array(await file.arrayBuffer())
  const result = pdf ? validatePdf({ type: file.type, size: file.size, bytes }) : validateCover({ type: file.type, size: file.size, name: file.name, bytes })
  if (!result.ok) return Response.json({ error: result.error }, { status: 400 })
  const ext = "ext" in result ? result.ext : "pdf"
  const contentType = pdf ? "application/pdf" : CONTENT_TYPE[ext as "jpg" | "png" | "webp"]

  if (local) {
    const name = `${randomUUID()}.${ext}`
    await mkdir(UPLOAD_DIR(), { recursive: true })
    await writeFile(path.join(UPLOAD_DIR(), name), bytes)
    return Response.json({ url: `/uploads/${name}` })
  }

  try {
    // Server-chosen name: the client filename never reaches the storage path.
    const key = `uploads/${randomUUID()}.${ext}`
    const client = new AwsClient({ accessKeyId: keyId!, secretAccessKey: secret!, service: "s3", region: "auto" })
    const res = await client.fetch(`https://${account}.r2.cloudflarestorage.com/${bucket}/${key}`, {
      method: "PUT",
      body: bytes,
      // R2 answers 411 when the PUT arrives without a Content-Length (chunked body), so set it explicitly.
      headers: { "content-type": contentType, "content-length": String(bytes.byteLength),"cache-control": "public, max-age=31536000, immutable" },
    })
    if (!res.ok) throw new Error(`R2 responded ${res.status}`)
    return Response.json({ url: `${publicUrl!.replace(/\/$/, "")}/${key}` })
  } catch (err) {
    console.error("admin upload: R2 put failed:", err instanceof Error ? err.message : "unknown error")
    return Response.json({ error: "Could not store the file. Try again shortly." }, { status: 502 })
  }
}
