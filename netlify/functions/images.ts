import { purgeCache } from '@netlify/cache'
import { getStore } from '@netlify/blobs'
import { getDb } from './db'
import { cmsAuthorization, isSameOrigin } from './auth'

const BLOB_REGION = 'ap-southeast-1'

function imageStore() {
  const context = (process.env.CONTEXT || 'dev').toLowerCase()
  const branch = (process.env.BRANCH || 'default').toLowerCase().replace(/[^a-z0-9-]/g, '-')
  const scope = context === 'production'
    ? 'production'
    : context === 'deploy-preview'
      ? `preview-${branch}`
      : context === 'branch-deploy'
        ? `branch-${branch}`
        : 'dev'
  return getStore({ name: `cms-images-${scope}`, region: BLOB_REGION, consistency: 'strong' })
}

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
    const { sql } = getDb()
    const id = extractImageId(req)

    if (req.method === 'GET') {
      if (id) {
        const rows = await sql`
          SELECT id, filename, mime_type, data_base64, blob_key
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
          data_base64: string | null
          blob_key: string | null
        }
        let buffer: Buffer
        if (row.blob_key) {
          const image = await imageStore().get(row.blob_key, { type: 'arrayBuffer', consistency: 'strong' })
          if (!image) return jsonResponse({ error: 'Image file not found' }, 404)
          buffer = Buffer.from(image)
        } else if (row.data_base64) {
          buffer = Buffer.from(row.data_base64, 'base64')
          // Migrate legacy database-backed images on first read.
          const store = imageStore()
          await store.set(row.id, new Blob([new Uint8Array(buffer)], { type: row.mime_type }), {
            metadata: { filename: row.filename, mimeType: row.mime_type },
          })
          await sql`UPDATE cms_images SET blob_key = ${row.id}, data_base64 = NULL WHERE id = ${row.id} AND blob_key IS NULL`
        } else {
          return jsonResponse({ error: 'Image file not found' }, 404)
        }
        return new Response(buffer, {
          status: 200,
          headers: {
            'Content-Type': row.mime_type,
            'Content-Disposition': `inline; filename="${row.filename.replace(/"/g, '')}"`,
            'Cache-Control': 'public, max-age=31536000, immutable',
            'Netlify-CDN-Cache-Control': 'public, max-age=31536000, immutable',
            'Netlify-Cache-Tag': `cms-image-${row.id}`,
            'X-Content-Type-Options': 'nosniff',
            'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox",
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
      if (!isSameOrigin(req)) return jsonResponse({ error: 'Origin tidak diizinkan.' }, 403)
      const auth = await cmsAuthorization(req, 'cms')
      if (auth.response) return auth.response
      const body = (await req.json()) as {
        filename?: string
        mimeType?: string
        dataBase64?: string
      }

      const filename = (body.filename || 'image.webp').trim().slice(0, 180)
      const mimeType = (body.mimeType || '').toLowerCase().trim()
      const dataBase64 = (body.dataBase64 || '').trim()

      if (!ALLOWED_MIME.has(mimeType)) {
        return jsonResponse(
          { error: 'Unsupported image format. Use JPG, PNG, WebP, GIF, or SVG.' },
          400
        )
      }
      if (!dataBase64) {
        return jsonResponse({ error: 'Image data is required.' }, 400)
      }

      const sizeBytes = Math.floor((dataBase64.length * 3) / 4)
      if (sizeBytes > 4 * 1024 * 1024) {
        return jsonResponse({ error: 'Image too large (max 4MB after compression).' }, 413)
      }

      const newId = `img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      const imageBuffer = Buffer.from(dataBase64, 'base64')
      if (imageBuffer.byteLength > 4 * 1024 * 1024) {
        return jsonResponse({ error: 'Image too large (max 4MB after compression).' }, 413)
      }
      const store = imageStore()
      try {
        await store.set(newId, new Blob([new Uint8Array(imageBuffer)], { type: mimeType }), {
          metadata: { filename, mimeType },
          onlyIfNew: true,
        })
        await sql`
          INSERT INTO cms_images (id, filename, mime_type, data_base64, blob_key, size_bytes)
          VALUES (${newId}, ${filename}, ${mimeType}, NULL, ${newId}, ${imageBuffer.byteLength})
        `
      } catch (error) {
        await store.delete(newId).catch(() => undefined)
        throw error
      }

      return jsonResponse(
        {
          id: newId,
          url: `/api/images/${newId}`,
          filename,
          mimeType,
          sizeBytes: imageBuffer.byteLength,
          createdAt: new Date().toISOString(),
        },
        201
      )
    }

    if (req.method === 'DELETE') {
      if (!isSameOrigin(req)) return jsonResponse({ error: 'Origin tidak diizinkan.' }, 403)
      const auth = await cmsAuthorization(req, 'cms')
      if (auth.response) return auth.response
      if (!id) {
        return jsonResponse({ error: 'Image id is required.' }, 400)
      }
      const rows = await sql`DELETE FROM cms_images WHERE id = ${id} RETURNING blob_key`
      const blobKey = rows[0]?.blob_key as string | null | undefined
      if (blobKey) {
        try { await imageStore().delete(blobKey) }
        catch (error) { console.error('[api/images] failed to delete image blob:', error) }
      }
      try { await purgeCache({ tags: [`cms-image-${id}`] }) }
      catch (error) { console.error('[api/images] failed to purge image cache:', error) }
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
