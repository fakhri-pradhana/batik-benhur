import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Star, X } from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import type { Testimonial } from '@/data/testimonials'

function emptyTestimonial(): Testimonial {
  return {
    id: `t-${Date.now()}`,
    name: '',
    role: '',
    type: 'retail',
    rating: 5,
    text: '',
    avatar: '',
    isDemo: false,
  }
}

export default function CmsTestimonialsPage() {
  const { data, saveTestimonial, deleteTestimonial } = useCms()
  const [editing, setEditing] = useState<Testimonial | null>(null)

  useEffect(() => {
    document.title = `Kelola Testimoni | ${data.site.name} CMS`
  }, [data.site.name])

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!editing) return
    const initials =
      editing.avatar.trim() ||
      editing.name
        .split(' ')
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    saveTestimonial({ ...editing, avatar: initials || 'BB' })
    setEditing(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-navy-900">Kelola Testimoni</h1>
          <p className="font-sans text-sm text-ink-muted">
            Ulasan pelanggan retail & klien seragam custom.
          </p>
        </div>
        <button
          onClick={() => setEditing(emptyTestimonial())}
          className="btn-primary inline-flex items-center gap-2 self-start"
        >
          <Plus size={16} /> Tambah Testimoni
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.testimonials.map((t) => (
          <div key={t.id} className="bg-cream-50 border border-cream-200 p-5 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={13} fill="#A86446" className="text-soga-500" />
                ))}
              </div>
              <span
                className={`font-sans text-[10px] px-2 py-0.5 uppercase tracking-wider ${
                  t.type === 'retail'
                    ? 'bg-status-success/15 text-status-success'
                    : 'bg-gold-100 text-soga-500'
                }`}
              >
                {t.type}
              </span>
            </div>

            <p className="font-sans text-sm text-ink-muted italic mb-4 flex-1">"{t.text}"</p>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-navy-800 text-cream-100 bb-on-navy flex items-center justify-center font-sans text-xs font-bold">
                {t.avatar}
              </div>
              <div className="min-w-0">
                <p className="font-sans text-sm font-medium text-navy-900 truncate">{t.name}</p>
                <p className="font-sans text-xs text-ink-muted truncate">{t.role}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-cream-200 flex justify-end gap-4">
              <button
                onClick={() => setEditing({ ...t })}
                className="inline-flex items-center gap-1 font-sans text-xs text-navy-900 hover:text-soga-500"
              >
                <Pencil size={13} /> Edit
              </button>
              <button
                onClick={() => {
                  if (window.confirm(`Hapus testimoni dari "${t.name}"?`)) deleteTestimonial(t.id)
                }}
                className="inline-flex items-center gap-1 font-sans text-xs text-status-error hover:underline"
              >
                <Trash2 size={13} /> Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-navy-900/50 flex items-center justify-center p-4">
          <div className="bg-cream-50 border border-cream-200 max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-2xl text-navy-900">
                {data.testimonials.some((t) => t.id === editing.id)
                  ? 'Edit Testimoni'
                  : 'Tambah Testimoni'}
              </h2>
              <button onClick={() => setEditing(null)} className="p-1 text-ink-muted hover:text-navy-800">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                    Nama *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                    Peran / Kota *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.role}
                    onChange={(e) => setEditing({ ...editing, role: e.target.value })}
                    className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                    Tipe
                  </label>
                  <select
                    value={editing.type}
                    onChange={(e) =>
                      setEditing({ ...editing, type: e.target.value as 'retail' | 'custom' })
                    }
                    className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                  >
                    <option value="retail">Retail</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>
                <div>
                  <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                    Rating (1-5)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={editing.rating}
                    onChange={(e) => setEditing({ ...editing, rating: Number(e.target.value) })}
                    className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                    Inisial Avatar
                  </label>
                  <input
                    type="text"
                    maxLength={3}
                    placeholder="Auto"
                    value={editing.avatar}
                    onChange={(e) => setEditing({ ...editing, avatar: e.target.value })}
                    className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                  Isi Testimoni *
                </label>
                <textarea
                  rows={3}
                  required
                  value={editing.text}
                  onChange={(e) => setEditing({ ...editing, text: e.target.value })}
                  className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                />
              </div>

              <label className="inline-flex items-center gap-2 font-sans text-sm text-navy-900 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editing.isDemo)}
                  onChange={(e) => setEditing({ ...editing, isDemo: e.target.checked })}
                />
                Tandai sebagai data demo/sampel
              </label>

              <div className="flex justify-end gap-3 pt-4 border-t border-cream-200">
                <button type="button" onClick={() => setEditing(null)} className="btn-secondary">
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  Simpan Testimoni
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
