export interface UploadedImageMeta {
  id: string
  url: string
  filename: string
  mimeType: string
  sizeBytes: number
  createdAt: string
}

async function compressImage(
  file: File,
  maxDim = 1400,
  quality = 0.82
): Promise<{ dataBase64: string; mimeType: string; filename: string }> {
  // Keep SVG / GIF as-is
  if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
    const buffer = await file.arrayBuffer()
    const bytes = new Uint8Array(buffer)
    let binary = ''
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i])
    }
    return {
      dataBase64: btoa(binary),
      mimeType: file.type,
      filename: file.name,
    }
  }

  const bitmapUrl = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image()
      el.onload = () => resolve(el)
      el.onerror = () => reject(new Error('Gagal membaca file gambar.'))
      el.src = bitmapUrl
    })

    let { width, height } = img
    if (width > maxDim || height > maxDim) {
      const ratio = Math.min(maxDim / width, maxDim / height)
      width = Math.round(width * ratio)
      height = Math.round(height * ratio)
    }

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Canvas tidak tersedia.')
    ctx.drawImage(img, 0, 0, width, height)

    const targetMime = file.type === 'image/png' ? 'image/png' : 'image/webp'
    const dataUrl = canvas.toDataURL(targetMime, quality)
    const base64 = dataUrl.split(',')[1] || ''
    const ext = targetMime === 'image/png' ? '.png' : '.webp'
    const baseName = file.name.replace(/\.[^.]+$/, '')

    return {
      dataBase64: base64,
      mimeType: targetMime,
      filename: `${baseName}${ext}`,
    }
  } finally {
    URL.revokeObjectURL(bitmapUrl)
  }
}

export async function uploadImageToCms(file: File): Promise<UploadedImageMeta> {
  const { dataBase64, mimeType, filename } = await compressImage(file)

  const res = await fetch('/api/images', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename, mimeType, dataBase64 }),
  })

  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string }
    throw new Error(err.error || `Upload gagal (${res.status})`)
  }

  return (await res.json()) as UploadedImageMeta
}

export async function listUploadedImages(): Promise<UploadedImageMeta[]> {
  const res = await fetch('/api/images')
  if (!res.ok) {
    throw new Error('Gagal memuat galeri media.')
  }
  const data = (await res.json()) as { items?: UploadedImageMeta[] }
  return Array.isArray(data.items) ? data.items : []
}

export async function deleteUploadedImage(id: string): Promise<void> {
  const res = await fetch(`/api/images?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
  if (!res.ok) {
    throw new Error('Gagal menghapus gambar.')
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}
