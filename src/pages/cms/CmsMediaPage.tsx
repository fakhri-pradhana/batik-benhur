import { useEffect, useRef, useState } from 'react'
import { Upload, Trash2, Copy, Check, Loader2, Images } from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import {
  uploadImageToCms,
  listUploadedImages,
  deleteUploadedImage,
  formatBytes,
  type UploadedImageMeta,
} from '@/utils/imageUpload'

export default function CmsMediaPage() {
  const { data } = useCms()
  const fileRef = useRef<HTMLInputElement>(null)
  const [items, setItems] = useState<UploadedImageMeta[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    document.title = `Galeri Media | ${data.site.name} CMS`
    loadImages()
  }, [data.site.name])

  async function loadImages() {
    setLoading(true)
    setError('')
    try {
      const list = await listUploadedImages()
      setItems(list)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat galeri.')
    } finally {
      setLoading(false)
    }
  }

  async function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || [])
    e.target.value = ''
    if (!files.length) return

    setUploading(true)
    setError('')
    try {
      for (const file of files) {
        const uploaded = await uploadImageToCms(file)
        setItems((prev) => [uploaded, ...prev])
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengunggah gambar.')
    } finally {
      setUploading(false)
    }
  }

  async function handleDelete(item: UploadedImageMeta) {
    if (!window.confirm(`Hapus gambar "${item.filename}" dari Netlify DB?`)) return
    try {
      await deleteUploadedImage(item.id)
      setItems((prev) => prev.filter((i) => i.id !== item.id))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus gambar.')
    }
  }

  function handleCopy(item: UploadedImageMeta) {
    navigator.clipboard.writeText(item.url)
    setCopiedId(item.id)
    setTimeout(() => setCopiedId(null), 1800)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-navy-900">Galeri Media</h1>
          <p className="font-sans text-sm text-ink-muted">
            Unggah dan kelola gambar di <strong>Netlify DB (Serverless Postgres)</strong>. Salin
            URL untuk digunakan di Produk, HomePage, atau Portofolio.
          </p>
        </div>

        <button
          type="button"
          disabled={uploading}
          onClick={() => fileRef.current?.click()}
          className="btn-primary self-start"
        >
          {uploading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Mengunggah...
            </>
          ) : (
            <>
              <Upload size={16} />
              Upload Gambar
            </>
          )}
        </button>

        <input
          ref={fileRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
          onChange={handleFiles}
          className="hidden"
        />
      </div>

      {error && (
        <div className="rounded-xl border border-status-error bg-red-50 px-4 py-3 font-sans text-sm text-status-error">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-16 text-center bb-card">
          <Loader2 size={28} className="animate-spin text-navy-800 mx-auto mb-3" />
          <p className="font-sans text-sm text-ink-muted">Memuat galeri dari database...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="py-16 text-center bb-card p-8">
          <Images size={44} className="text-navy-300 mx-auto mb-3" />
          <h2 className="font-serif text-xl text-navy-900 mb-1">Belum ada gambar</h2>
          <p className="font-sans text-sm text-ink-muted mb-5">
            Klik tombol Upload Gambar untuk menyimpan foto produk atau hero ke Netlify DB.
          </p>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="btn-secondary"
          >
            <Upload size={15} /> Pilih Gambar
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {items.map((item) => (
            <div key={item.id} className="bb-card flex flex-col">
              <div className="aspect-[4/3] bg-cream-100 overflow-hidden">
                <img
                  src={item.url}
                  alt={item.filename}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <p className="font-sans text-sm font-semibold text-navy-900 truncate mb-0.5">
                  {item.filename}
                </p>
                <p className="font-sans text-xs text-ink-muted mb-3">
                  {formatBytes(item.sizeBytes)} · {item.mimeType.replace('image/', '').toUpperCase()}
                </p>

                <div className="mt-auto pt-3 border-t border-cream-200 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-navy-800 hover:text-soga-500"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check size={13} className="text-status-success" /> Disalin
                      </>
                    ) : (
                      <>
                        <Copy size={13} /> Salin URL
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-status-error hover:underline"
                  >
                    <Trash2 size={13} /> Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
