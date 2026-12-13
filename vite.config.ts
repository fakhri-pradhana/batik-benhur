import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

function cmsPersistencePlugin(): Plugin {
  const dataFile = path.resolve(process.cwd(), 'public/cms-data.json')
  const uploadsDir = path.resolve(process.cwd(), '.cms-uploads')
  const uploadsIndex = path.resolve(uploadsDir, 'index.json')

  function readUploadsIndex(): Array<{
    id: string
    filename: string
    mimeType: string
    sizeBytes: number
    createdAt: string
    url: string
  }> {
    if (!fs.existsSync(uploadsIndex)) return []
    try {
      return JSON.parse(fs.readFileSync(uploadsIndex, 'utf-8'))
    } catch {
      return []
    }
  }

  function writeUploadsIndex(items: ReturnType<typeof readUploadsIndex>) {
    fs.mkdirSync(uploadsDir, { recursive: true })
    fs.writeFileSync(uploadsIndex, JSON.stringify(items, null, 2), 'utf-8')
  }

  return {
    name: 'batik-benhur-cms-api',
    configureServer(server) {
      server.middlewares.use('/api/cms', (req, res, next) => {
        if (req.method === 'GET') {
          if (fs.existsSync(dataFile)) {
            res.setHeader('Content-Type', 'application/json')
            res.end(fs.readFileSync(dataFile, 'utf-8'))
          } else {
            res.statusCode = 404
            res.end(JSON.stringify({ error: 'Not initialized' }))
          }
          return
        }

        if (req.method === 'POST') {
          let body = ''
          req.on('data', (chunk) => {
            body += chunk
          })
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body)
              fs.mkdirSync(path.dirname(dataFile), { recursive: true })
              fs.writeFileSync(dataFile, JSON.stringify(parsed, null, 2), 'utf-8')
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ ok: true }))
            } catch {
              res.statusCode = 400
              res.end(JSON.stringify({ error: 'Invalid JSON' }))
            }
          })
          return
        }

        if (req.method === 'DELETE') {
          if (fs.existsSync(dataFile)) {
            fs.unlinkSync(dataFile)
          }
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true }))
          return
        }

        next()
      })

      server.middlewares.use('/api/images', (req, res, next) => {
        const parsedUrl = new URL(req.url || '/', 'http://localhost')
        const pathId = parsedUrl.pathname.replace(/^\/+/, '').trim()
        const id = parsedUrl.searchParams.get('id') || (pathId || null)

        if (req.method === 'GET') {
          const items = readUploadsIndex()
          if (id) {
            const meta = items.find((i) => i.id === id)
            const filePath = path.resolve(uploadsDir, `${id}.bin`)
            if (!meta || !fs.existsSync(filePath)) {
              res.statusCode = 404
              res.end(JSON.stringify({ error: 'Image not found' }))
              return
            }
            res.setHeader('Content-Type', meta.mimeType)
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
            res.end(fs.readFileSync(filePath))
            return
          }
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ items }))
          return
        }

        if (req.method === 'POST') {
          let body = ''
          req.on('data', (chunk) => {
            body += chunk
          })
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body) as {
                filename?: string
                mimeType?: string
                dataBase64?: string
              }
              const filename = (parsed.filename || 'image.webp').trim()
              const mimeType = (parsed.mimeType || 'image/webp').trim()
              const dataBase64 = (parsed.dataBase64 || '').trim()
              if (!dataBase64) {
                res.statusCode = 400
                res.end(JSON.stringify({ error: 'Missing image data' }))
                return
              }
              const buf = Buffer.from(dataBase64, 'base64')
              const newId = `img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
              fs.mkdirSync(uploadsDir, { recursive: true })
              fs.writeFileSync(path.resolve(uploadsDir, `${newId}.bin`), buf)

              const entry = {
                id: newId,
                filename,
                mimeType,
                sizeBytes: buf.length,
                createdAt: new Date().toISOString(),
                url: `/api/images/${newId}`,
              }
              const items = readUploadsIndex()
              writeUploadsIndex([entry, ...items])

              res.statusCode = 201
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify(entry))
            } catch {
              res.statusCode = 400
              res.end(JSON.stringify({ error: 'Invalid JSON' }))
            }
          })
          return
        }

        if (req.method === 'DELETE' && id) {
          const items = readUploadsIndex().filter((i) => i.id !== id)
          writeUploadsIndex(items)
          const filePath = path.resolve(uploadsDir, `${id}.bin`)
          if (fs.existsSync(filePath)) fs.unlinkSync(filePath)
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true }))
          return
        }

        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), cmsPersistencePlugin()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
