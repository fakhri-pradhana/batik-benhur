import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import ImageUploader from '@/components/cms/ImageUploader'
import type { PortfolioProject } from '@/data/portfolio'

function emptyPortfolio(): PortfolioProject {
  return {
    id: `pp-${Date.now()}`,
    clientName: '',
    clientType: 'Perusahaan Swasta',
    quantity: 100,
    motif: '',
    colors: ['#3B2921', '#A86446', '#F8F5EF'],
    material: 'Katun Prima',
    description: '',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    tags: ['Korporat'],
  }
}

export default function CmsPortfolioPage() {
  const { data, savePortfolio, deletePortfolio } = useCms()
  const [editing, setEditing] = useState<PortfolioProject | null>(null)
  const [colorsText, setColorsText] = useState('')
  const [tagsText, setTagsText] = useState('')

  useEffect(() => {
    document.title = `Kelola Portofolio | ${data.site.name} CMS`
  }, [data.site.name])

  function openNew() {
    const item = emptyPortfolio()
    setEditing(item)
    setColorsText(item.colors.join(', '))
    setTagsText(item.tags.join(', '))
  }

  function openEdit(item: PortfolioProject) {
    setEditing({ ...item })
    setColorsText(item.colors.join(', '))
    setTagsText(item.tags.join(', '))
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!editing) return
    savePortfolio({
      ...editing,
      colors: colorsText
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      tags: tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    })
    setEditing(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-navy-900">Kelola Portofolio</h1>
          <p className="font-sans text-sm text-ink-muted">
            Proyek seragam batik custom yang ditampilkan di Beranda & Halaman Custom Uniform.
          </p>
        </div>
        <button onClick={openNew} className="btn-primary inline-flex items-center gap-2 self-start">
          <Plus size={16} /> Tambah Portofolio
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.portfolio.map((proj) => (
          <div key={proj.id} className="bg-cream-50 border border-cream-200 flex flex-col">
            <div className="aspect-[4/3] bg-cream-100 overflow-hidden">
              <img
                src={proj.image}
                alt={proj.clientName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <p className="font-sans text-xs text-soga-500 uppercase tracking-wider mb-1">
                {proj.clientType} · {proj.quantity} pcs
              </p>
              <h2 className="font-serif text-lg text-navy-900 mb-1">{proj.clientName}</h2>
              <p className="font-sans text-xs text-ink-muted mb-3 line-clamp-2">
                {proj.motif} — {proj.material}
              </p>
              <div className="mt-auto pt-3 border-t border-cream-200 flex justify-end gap-4">
                <button
                  onClick={() => openEdit(proj)}
                  className="inline-flex items-center gap-1 font-sans text-xs text-navy-900 hover:text-soga-500"
                >
                  <Pencil size={13} /> Edit
                </button>
                <button
                  onClick={() => {
                    if (window.confirm(`Hapus portofolio "${proj.clientName}"?`))
                      deletePortfolio(proj.id)
                  }}
                  className="inline-flex items-center gap-1 font-sans text-xs text-status-error hover:underline"
                >
                  <Trash2 size={13} /> Hapus
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-navy-900/50 flex items-center justify-center p-4">
          <div className="bg-cream-50 border border-cream-200 max-w-xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-2xl text-navy-900">
                {data.portfolio.some((p) => p.id === editing.id)
                  ? 'Edit Portofolio'
                  : 'Tambah Portofolio'}
              </h2>
              <button
                onClick={() => setEditing(null)}
                className="p-1 text-ink-muted hover:text-navy-800"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                    Nama Klien *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.clientName}
                    onChange={(e) => setEditing({ ...editing, clientName: e.target.value })}
                    className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                    Tipe Klien *
                  </label>
                  <input
                    type="text"
                    required
                    list="cms-client-types"
                    value={editing.clientType}
                    onChange={(e) => setEditing({ ...editing, clientType: e.target.value })}
                    className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                  />
                  <datalist id="cms-client-types">
                    {data.masterData.clientTypes.map((ct) => (
                      <option key={ct} value={ct} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                    Jumlah (pcs) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={editing.quantity}
                    onChange={(e) => setEditing({ ...editing, quantity: Number(e.target.value) })}
                    className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                    Motif *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.motif}
                    onChange={(e) => setEditing({ ...editing, motif: e.target.value })}
                    className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                    Bahan *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.material}
                    onChange={(e) => setEditing({ ...editing, material: e.target.value })}
                    className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                    Warna Hex (pisah koma)
                  </label>
                  <input
                    type="text"
                    value={colorsText}
                    onChange={(e) => setColorsText(e.target.value)}
                    className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                  />
                </div>
              </div>

              <ImageUploader
                label="Gambar Proyek *"
                value={editing.image}
                onChange={(url) => setEditing({ ...editing, image: url })}
              />

              <div>
                <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                  Tag (pisah koma)
                </label>
                <input
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                />
              </div>

              <div>
                <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                  Deskripsi *
                </label>
                <textarea
                  rows={3}
                  required
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-cream-200">
                <button type="button" onClick={() => setEditing(null)} className="btn-secondary">
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  Simpan Portofolio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
