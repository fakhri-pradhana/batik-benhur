import { useRef, useState } from 'react'
import { Upload, Images, Loader2, X, Trash2 } from 'lucide-react'
import {
  uploadImageToCms,
  listUploadedImages,
  deleteUploadedImage,
  formatBytes,
  type UploadedImageMeta,
} from '@/utils/imageUpload'

interface ImageUploaderProps {
  value: string
  onChange: (url: string) => void
  label?: string
  placeholder?: string
  showPreview?: boolean
}

export default function ImageUploader({
  value,
  onChange,
  label = 'Gambar',
  placeholder = 'https://... atau upload gambar',
  showPreview = true,
}: ImageUploaderProps) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [galleryLoading, setGalleryLoading] = useState(false)
  const [galleryItems, setGalleryItems] = useState<UploadedImageMeta[]>([])

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    e.target.value = ''
    setError('')
    setUploading(true)
    try {
      const uploaded = await uploadImageToCms(file)
      onChange(uploaded.url)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengunggah gambar.')
    } finally {
      setUploading(false)
    }
  }

  async function openGallery() {
    setGalleryOpen(true)
    setGalleryLoading(true)
    setError('')
    try {
      const items = await listUploadedImages()
      setGalleryItems(items)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat galeri.')
    } finally {
      setGalleryLoading(false)
    }
  }

  async function handleDeleteGalleryItem(id: string) {
    if (!window.confirm('Hapus gambar ini dari database?')) return
    try {
      await deleteUploadedImage(id)
      setGalleryItems((prev) => prev.filter((i) => i.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus gambar.')
    }
  }

  return (
    <div className="space-y-2">
      {label && (
        <label className="block font-sans text-xs font-semibold text-navy-900">
          {label}
        </label>
      )}

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="input-field flex-1 text-sm"
        />

        <div className="flex gap-2">
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="btn-navy min-h-[48px] px-4 text-xs whitespace-nowrap"
          >
            {uploading ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Mengunggah...
              </>
            ) : (
              <>
                <Upload size={14} />
                Upload
              </>
            )}
          </button>

          <button
            type="button"
            onClick={openGallery}
            className="btn-secondary min-h-[48px] px-4 text-xs whitespace-nowrap"
            title="Pilih dari Galeri Netlify DB"
          >
            <Images size={14} />
            Galeri
          </button>
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {error && (
        <p className="font-sans text-xs text-status-error">{error}</p>
      )}

      {showPreview && value && (
        <div className="flex items-center gap-3 p-2 rounded-xl border border-cream-200 bg-white">
          <img
            src={value}
            alt="Preview"
            className="w-14 h-14 object-cover rounded-lg bg-cream-100 flex-shrink-0"
          />
          <p className="font-sans text-xs text-ink-muted truncate flex-1">{value}</p>
        </div>
      )}

      {galleryOpen && (
        <div
          className="fixed inset-0 z-[60] bg-navy-900/60 flex items-center justify-center p-4"
          onClick={() => setGalleryOpen(false)}
        >
          <div
            className="bg-cream-50 rounded-2xl border border-cream-200 max-w-3xl w-full max-h-[85vh] flex flex-col shadow-bb-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-cream-200">
              <div>
                <h3 className="font-serif text-xl text-navy-900">Galeri Media (Netlify DB)</h3>
                <p className="font-sans text-xs text-ink-muted">
                  Pilih gambar yang sudah diunggah atau unggah gambar baru.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                className="p-1.5 text-ink-muted hover:text-navy-900"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {galleryLoading ? (
                <div className="py-12 text-center">
                  <Loader2 size={24} className="animate-spin text-navy-800 mx-auto mb-2" />
                  <p className="font-sans text-sm text-ink-muted">Memuat gambar...</p>
                </div>
              ) : galleryItems.length === 0 ? (
                <div className="py-12 text-center">
                  <Images size={36} className="text-navy-300 mx-auto mb-3" />
                  <p className="font-sans text-sm text-ink-muted">
                    Belum ada gambar yang diunggah ke Netlify DB.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {galleryItems.map((item) => (
                    <div
                      key={item.id}
                      className="group border border-cream-200 rounded-xl bg-white overflow-hidden flex flex-col"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onChange(item.url)
                          setGalleryOpen(false)
                        }}
                        className="aspect-square bg-cream-100 overflow-hidden block w-full"
                      >
                        <img
                          src={item.url}
                          alt={item.filename}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </button>
                      <div className="p-2 flex items-center justify-between gap-1">
                        <div className="min-w-0">
                          <p className="font-sans text-[11px] font-medium text-navy-900 truncate">
                            {item.filename}
                          </p>
                          <p className="font-sans text-[10px] text-ink-muted">
                            {formatBytes(item.sizeBytes)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteGalleryItem(item.id)}
                          className="p-1 text-ink-muted hover:text-status-error flex-shrink-0"
                          title="Hapus gambar"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
