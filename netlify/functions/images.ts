import { ensureTables, getSql } from './db'

const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
])

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function extractImageId(req: Request): string | null {
  const url = new URL(req.url)
  const queryId = url.searchParams.get('id')
  if (queryId) return queryId.trim()

  const parts = url.pathname.split('/').filter(Boolean)
  const last = parts[parts.length - 1]
  if (last && last !== 'images') return last
  return null
}

export default async function handler(req: Request): Promise<Response> {
  try {
    await ensureTables()
    const sql = getSql()
    const id = extractImageId(req)

    if (req.method === 'GET') {
      if (id) {
        const rows = await sql`
          SELECT id, filename, mime_type, data_base64
          FROM cms_images
          WHERE id = ${id}
          LIMIT 1
        `
        if (!rows.length) {
          return jsonResponse({ error: 'Image not found' }, 404)
        }
        const row = rows[0] as {
          id: string
          filename: string
          mime_type: string
          data_base64: string
        }
        const buffer = Buffer.from(row.data_base64, 'base64')
        return new Response(buffer, {
          status: 200,
          headers: {
            'Content-Type': row.mime_type,
            'Content-Disposition': `inline; filename="${row.filename.replace(/"/g, '')}"`,
            'Cache-Control': 'public, max-age=31536000, immutable',
          },
        })
      }

      const rows = await sql`
        SELECT id, filename, mime_type, size_bytes, created_at
        FROM cms_images
        ORDER BY created_at DESC
        LIMIT 100
      `
      const items = rows.map((r) => ({
        id: r.id as string,
        filename: r.filename as string,
        mimeType: r.mime_type as string,
        sizeBytes: Number(r.size_bytes),
        createdAt: String(r.created_at),
        url: `/api/images/${r.id}`,
      }))
      return jsonResponse({ items })
    }

    if (req.method === 'POST') {
      const body = (await req.json()) as {
        filename?: string
        mimeType?: string
        dataBase64?: string
      }

      const filename = (body.filename || 'image.webp').trim().slice(0, 180)
      const mimeType = (body.mimeType || '').toLowerCase().trim()
      const dataBase64 = (body.dataBase64 || '').trim()

      if (!ALLOWED_MIME.has(mimeType)) {
        return jsonResponse({ error: 'Unsupported image format. Use JPG, PNG, WebP, GIF, or SVG.' }, 400)
      }
      if (!dataBase64) {
        return jsonResponse({ error: 'Image data is required.' }, 400)
      }

      const sizeBytes = Math.floor((dataBase64.length * 3) / 4)
      if (sizeBytes > 4 * 1024 * 1024) {
        return jsonResponse({ error: 'Image too large (max 4MB after compression).' }, 413)
      }

      const newId = `img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      await sql`
        INSERT INTO cms_images (id, filename, mime_type, data_base64, size_bytes)
        VALUES (${newId}, ${filename}, ${mimeType}, ${dataBase64}, ${sizeBytes})
      `

      return jsonResponse(
        {
          id: newId,
          url: `/api/images/${newId}`,
          filename,
          mimeType,
          sizeBytes,
          createdAt: new Date().toISOString(),
        },
        201
      )
    }

    if (req.method === 'DELETE') {
      if (!id) {
        return jsonResponse({ error: 'Image id is required.' }, 400)
      }
      await sql`DELETE FROM cms_images WHERE id = ${id}`
      return jsonResponse({ ok: true })
    }

    return jsonResponse({ error: 'Method not allowed' }, 405)
  } catch (err) {
    console.error('[api/images] error:', err)
    return jsonResponse(
      { error: err instanceof Error ? err.message : 'Internal server error' },
      500
    )
  }
}
