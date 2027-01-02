export const MAX_VIDEO_BYTES = 500 * 1024 * 1024
export const VIDEO_TYPES: Record<string, string> = { 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov' }

// Videos go straight from the browser to R2, so only the declared type and size can be checked here.
export function validateVideoRequest(file: { type: string; size: number }): { ok: true; ext: string } | { ok: false; error: string } {
  const ext = VIDEO_TYPES[file.type]
  if (!ext) return { ok: false, error: 'Use an MP4, WebM or MOV video.' }
  if (!(file.size > 0)) return { ok: false, error: 'The file is empty.' }
  if (file.size > MAX_VIDEO_BYTES) return { ok: false, error: 'The video must be 500 MB or smaller.' }
  return { ok: true, ext }
}
