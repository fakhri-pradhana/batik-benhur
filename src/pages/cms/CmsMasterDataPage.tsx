import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, RotateCcw, Save, Check } from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import ImageUploader from '@/components/cms/ImageUploader'
import {
  defaultMasterData,
  getBadgeClassName,
  type BadgeTone,
  type MasterBadge,
  type MasterCategory,
  type MasterData,
} from '@/data/masterData'
import type { UniformColorOption } from '@/data/uniformOptions'

type TabKey = 'categories' | 'badges' | 'presets' | 'uniform'

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export default function CmsMasterDataPage() {
  const { data, saveMasterData } = useCms()
  const [form, setForm] = useState<MasterData>(data.masterData)
  const [activeTab, setActiveTab] = useState<TabKey>('categories')
  const [savedToast, setSavedToast] = useState(false)

  // Modal states
  const [editingCat, setEditingCat] = useState<{ isNew: boolean; item: MasterCategory } | null>(
    null
  )
  const [editingBadge, setEditingBadge] = useState<{ isNew: boolean; item: MasterBadge } | null>(
    null
  )
  const [editingColor, setEditingColor] = useState<{
    isNew: boolean
    item: UniformColorOption
  } | null>(null)

  // Quick input states
  const [newSize, setNewSize] = useState('')
  const [newClientType, setNewClientType] = useState('')
  const [newDeadline, setNewDeadline] = useState('')

  useEffect(() => {
    document.title = `Master Data | ${data.site.name} CMS`
  }, [data.site.name])

  useEffect(() => {
    setForm(data.masterData)
  }, [data.masterData])

  function commit(next: MasterData) {
    setForm(next)
    saveMasterData(next)
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 2000)
  }

  function handleReset() {
    if (!window.confirm('Kembalikan seluruh Master Data ke pengaturan default?')) return
    commit(defaultMasterData)
  }

  // Category handlers
  function saveCategory(e: React.FormEvent) {
    e.preventDefault()
    if (!editingCat) return
    const item = {
      ...editingCat.item,
      id: editingCat.item.id.trim() || slugify(editingCat.item.label) || `cat-${Date.now()}`,
      ctaLabel: editingCat.item.ctaLabel.trim() || `Lihat ${editingCat.item.label}`,
    }
    const nextCats = editingCat.isNew
      ? [...form.categories, item]
      : form.categories.map((c) => (c.id === item.id ? item : c))
    commit({ ...form, categories: nextCats })
    setEditingCat(null)
  }

  // Badge handlers
  function saveBadge(e: React.FormEvent) {
    e.preventDefault()
    if (!editingBadge) return
    const item = {
      ...editingBadge.item,
      id: editingBadge.item.id.trim() || slugify(editingBadge.item.label) || `badge-${Date.now()}`,
    }
    const nextBadges = editingBadge.isNew
      ? [...form.badges, item]
      : form.badges.map((b) => (b.id === item.id ? item : b))
    commit({ ...form, badges: nextBadges })
    setEditingBadge(null)
  }

  // Color handlers
  function saveColor(e: React.FormEvent) {
    e.preventDefault()
    if (!editingColor) return
    const item = {
      ...editingColor.item,
      id: editingColor.item.id.trim() || slugify(editingColor.item.label) || `col-${Date.now()}`,
    }
    const nextColors = editingColor.isNew
      ? [...form.uniformColors, item]
      : form.uniformColors.map((c) => (c.id === item.id ? item : c))
    commit({ ...form, uniformColors: nextColors })
    setEditingColor(null)
  }

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'categories', label: 'Kategori Produk' },
    { key: 'badges', label: 'Badge Produk' },
    { key: 'presets', label: 'Ukuran & Tipe Klien' },
    { key: 'uniform', label: 'Warna & Target Waktu Seragam' },
  ]

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-navy-900">Master Data</h1>
          <p className="font-sans text-sm text-ink-muted">
            Kelola referensi kategori produk, badge, ukuran, tipe klien portofolio, serta opsi
            warna & target waktu konfigurator.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start">
          {savedToast && (
            <span className="inline-flex items-center gap-1 font-sans text-xs text-status-success font-semibold">
              <Check size={14} /> Tersimpan
            </span>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="btn-secondary min-h-[40px] px-4 text-xs"
          >
            <RotateCcw size={13} /> Reset Default
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap border-b border-cream-200">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActiveTab(t.key)}
            className={`font-sans text-sm font-semibold px-4 py-3 border-b-2 transition-colors ${
              activeTab === t.key
                ? 'border-navy-800 text-navy-900'
                : 'border-transparent text-ink-muted hover:text-navy-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Kategori Produk */}
      {activeTab === 'categories' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="font-sans text-sm text-ink-muted">
              Kategori tampil di Navbar, Footer, HomePage, Filter Toko, dan pilihan Produk CMS.
            </p>
            <button
              type="button"
              onClick={() =>
                setEditingCat({
                  isNew: true,
                  item: {
                    id: '',
                    label: '',
                    description: '',
                    ctaLabel: '',
                    image:
                      'https://images.unsplash.com/photo-1610189000182-aeff33d2b6f5?w=800&q=80',
                  },
                })
              }
              className="btn-primary min-h-[42px] px-5 text-xs"
            >
              <Plus size={14} /> Tambah Kategori
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {form.categories.map((cat) => (
              <div key={cat.id} className="bb-card flex flex-col">
                <div className="aspect-[4/3] bg-cream-100 overflow-hidden">
                  <img src={cat.image} alt={cat.label} className="w-full h-full object-cover" />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-soga-500">
                    /{cat.id}
                  </span>
                  <h3 className="font-serif text-xl text-navy-900 mb-1">{cat.label}</h3>
                  <p className="font-sans text-xs text-ink-muted mb-3 flex-1">{cat.description}</p>
                  <div className="pt-3 border-t border-cream-200 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setEditingCat({ isNew: false, item: { ...cat } })}
                      className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-navy-800 hover:text-soga-500"
                    >
                      <Pencil size={13} /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (form.categories.length <= 1) return
                        if (window.confirm(`Hapus kategori "${cat.label}"?`)) {
                          commit({
                            ...form,
                            categories: form.categories.filter((c) => c.id !== cat.id),
                          })
                        }
                      }}
                      className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-status-error hover:underline"
                    >
                      <Trash2 size={13} /> Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Badge Produk */}
      {activeTab === 'badges' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="font-sans text-sm text-ink-muted">
              Badge label produk yang tampil pada kartu dan halaman detail produk.
            </p>
            <button
              type="button"
              onClick={() =>
                setEditingBadge({
                  isNew: true,
                  item: { id: '', label: '', tone: 'gold' },
                })
              }
              className="btn-primary min-h-[42px] px-5 text-xs"
            >
              <Plus size={14} /> Tambah Badge
            </button>
          </div>

          <div className="bb-card divide-y divide-cream-200">
            {form.badges.map((badge) => (
              <div key={badge.id} className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className={getBadgeClassName(badge.tone)}>{badge.label}</span>
                  <div>
                    <p className="font-sans text-sm font-semibold text-navy-900">{badge.label}</p>
                    <p className="font-sans text-xs text-ink-muted">
                      ID: <code>{badge.id}</code> · Tone: {badge.tone}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingBadge({ isNew: false, item: { ...badge } })}
                    className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-navy-800 hover:text-soga-500"
                  >
                    <Pencil size={13} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Hapus badge "${badge.label}"?`)) {
                        commit({
                          ...form,
                          badges: form.badges.filter((b) => b.id !== badge.id),
                        })
                      }
                    }}
                    className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-status-error hover:underline"
                  >
                    <Trash2 size={13} /> Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Ukuran & Tipe Klien */}
      {activeTab === 'presets' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Size Presets */}
          <div className="bb-card p-6 space-y-4">
            <h2 className="font-serif text-xl text-navy-900">Preset Ukuran Produk</h2>
            <p className="font-sans text-xs text-ink-muted">
              Digunakan sebagai pilihan cepat ukuran saat menambah/mengedit produk.
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Tambah ukuran (mis. XXXL)"
                value={newSize}
                onChange={(e) => setNewSize(e.target.value)}
                className="input-field flex-1 text-sm"
              />
              <button
                type="button"
                onClick={() => {
                  const v = newSize.trim()
                  if (!v || form.sizePresets.includes(v)) return
                  commit({ ...form, sizePresets: [...form.sizePresets, v] })
                  setNewSize('')
                }}
                className="btn-navy min-h-[48px] px-4 text-xs"
              >
                <Plus size={14} /> Tambah
              </button>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {form.sizePresets.map((sz) => (
                <span
                  key={sz}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream-100 border border-cream-200 font-sans text-xs font-semibold text-navy-900"
                >
                  {sz}
                  <button
                    type="button"
                    onClick={() =>
                      commit({
                        ...form,
                        sizePresets: form.sizePresets.filter((s) => s !== sz),
                      })
                    }
                    className="text-ink-muted hover:text-status-error"
                    aria-label={`Hapus ${sz}`}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Portfolio Client Types */}
          <div className="bb-card p-6 space-y-4">
            <h2 className="font-serif text-xl text-navy-900">Tipe Klien Portofolio</h2>
            <p className="font-sans text-xs text-ink-muted">
              Daftar tipe klien standar untuk form Portofolio Seragam Custom.
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Tambah tipe klien..."
                value={newClientType}
                onChange={(e) => setNewClientType(e.target.value)}
                className="input-field flex-1 text-sm"
              />
              <button
                type="button"
                onClick={() => {
                  const v = newClientType.trim()
                  if (!v || form.clientTypes.includes(v)) return
                  commit({ ...form, clientTypes: [...form.clientTypes, v] })
                  setNewClientType('')
                }}
                className="btn-navy min-h-[48px] px-4 text-xs"
              >
                <Plus size={14} /> Tambah
              </button>
            </div>
            <div className="space-y-2 pt-2">
              {form.clientTypes.map((ct) => (
                <div
                  key={ct}
                  className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-cream-50 border border-cream-200"
                >
                  <span className="font-sans text-sm text-navy-900">{ct}</span>
                  <button
                    type="button"
                    onClick={() =>
                      commit({
                        ...form,
                        clientTypes: form.clientTypes.filter((c) => c !== ct),
                      })
                    }
                    className="text-ink-muted hover:text-status-error"
                    aria-label={`Hapus ${ct}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Warna & Target Waktu Seragam */}
      {activeTab === 'uniform' && (
        <div className="space-y-6">
          <div className="bb-card p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-serif text-xl text-navy-900">Warna Dasar Konfigurator</h2>
                <p className="font-sans text-xs text-ink-muted">
                  Warna dasar seragam beserta warna garis motif untuk kontras otomatis.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditingColor({
                    isNew: true,
                    item: {
                      id: '',
                      label: '',
                      hex: '#1E3F7A',
                      motifStroke: '#E3C079',
                      accentColor: '#C8993E',
                    },
                  })
                }
                className="btn-primary min-h-[40px] px-4 text-xs"
              >
                <Plus size={14} /> Tambah Warna
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {form.uniformColors.map((col) => (
                <div
                  key={col.id}
                  className="flex items-center justify-between p-3 rounded-xl border border-cream-200 bg-cream-50"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-8 h-8 rounded-full border border-navy-900/20 flex-shrink-0"
                      style={{ backgroundColor: col.hex }}
                    />
                    <div>
                      <p className="font-sans text-sm font-semibold text-navy-900">{col.label}</p>
                      <p className="font-sans text-[11px] text-ink-muted">{col.hex}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingColor({ isNew: false, item: { ...col } })}
                      className="p-1.5 text-navy-800 hover:text-soga-500"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (form.uniformColors.length <= 1) return
                        commit({
                          ...form,
                          uniformColors: form.uniformColors.filter((c) => c.id !== col.id),
                        })
                      }}
                      className="p-1.5 text-status-error"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bb-card p-6 space-y-4">
            <h2 className="font-serif text-xl text-navy-900">Target Waktu Konfigurator</h2>
            <div className="flex gap-2 max-w-md">
              <input
                type="text"
                placeholder="Tambah opsi waktu (mis. 3 bulan)"
                value={newDeadline}
                onChange={(e) => setNewDeadline(e.target.value)}
                className="input-field flex-1 text-sm"
              />
              <button
                type="button"
                onClick={() => {
                  const v = newDeadline.trim()
                  if (!v) return
                  const id = v.toLowerCase()
                  if (form.uniformDeadlines.some((d) => d.id === id)) return
                  commit({
                    ...form,
                    uniformDeadlines: [...form.uniformDeadlines, { id, label: v }],
                  })
                  setNewDeadline('')
                }}
                className="btn-navy min-h-[48px] px-4 text-xs"
              >
                <Plus size={14} /> Tambah
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {form.uniformDeadlines.map((d) => (
                <span
                  key={d.id}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cream-100 border border-cream-200 font-sans text-xs font-semibold text-navy-900"
                >
                  {d.label}
                  <button
                    type="button"
                    onClick={() =>
                      commit({
                        ...form,
                        uniformDeadlines: form.uniformDeadlines.filter((x) => x.id !== d.id),
                      })
                    }
                    className="text-ink-muted hover:text-status-error"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Edit Category */}
      {editingCat && (
        <div className="fixed inset-0 z-50 bg-navy-900/50 flex items-center justify-center p-4">
          <div className="bg-cream-50 rounded-2xl border border-cream-200 max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-bb-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-2xl text-navy-900">
                {editingCat.isNew ? 'Tambah Kategori' : 'Edit Kategori'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingCat(null)}
                className="p-1 text-ink-muted hover:text-navy-900"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveCategory} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Nama Kategori *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingCat.item.label}
                    onChange={(e) =>
                      setEditingCat({
                        ...editingCat,
                        item: { ...editingCat.item, label: e.target.value },
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Slug ID
                  </label>
                  <input
                    type="text"
                    disabled={!editingCat.isNew}
                    placeholder="otomatis dari nama"
                    value={editingCat.item.id}
                    onChange={(e) =>
                      setEditingCat({
                        ...editingCat,
                        item: { ...editingCat.item, id: e.target.value },
                      })
                    }
                    className="input-field disabled:bg-cream-100"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Deskripsi Singkat *
                </label>
                <input
                  type="text"
                  required
                  value={editingCat.item.description}
                  onChange={(e) =>
                    setEditingCat({
                      ...editingCat,
                      item: { ...editingCat.item, description: e.target.value },
                    })
                  }
                  className="input-field"
                />
              </div>

              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Teks CTA
                </label>
                <input
                  type="text"
                  placeholder="Lihat Daster"
                  value={editingCat.item.ctaLabel}
                  onChange={(e) =>
                    setEditingCat({
                      ...editingCat,
                      item: { ...editingCat.item, ctaLabel: e.target.value },
                    })
                  }
                  className="input-field"
                />
              </div>

              <ImageUploader
                label="Gambar Kategori (4:5)"
                value={editingCat.item.image}
                onChange={(url) =>
                  setEditingCat({
                    ...editingCat,
                    item: { ...editingCat.item, image: url },
                  })
                }
              />

              <div className="flex justify-end gap-3 pt-3 border-t border-cream-200">
                <button type="button" onClick={() => setEditingCat(null)} className="btn-secondary">
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  <Save size={14} /> Simpan Kategori
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Edit Badge */}
      {editingBadge && (
        <div className="fixed inset-0 z-50 bg-navy-900/50 flex items-center justify-center p-4">
          <div className="bg-cream-50 rounded-2xl border border-cream-200 max-w-md w-full p-6 shadow-bb-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-2xl text-navy-900">
                {editingBadge.isNew ? 'Tambah Badge' : 'Edit Badge'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingBadge(null)}
                className="p-1 text-ink-muted hover:text-navy-900"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveBadge} className="space-y-4">
              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Label Badge *
                </label>
                <input
                  type="text"
                  required
                  value={editingBadge.item.label}
                  onChange={(e) =>
                    setEditingBadge({
                      ...editingBadge,
                      item: { ...editingBadge.item, label: e.target.value },
                    })
                  }
                  className="input-field"
                />
              </div>
              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Slug ID
                </label>
                <input
                  type="text"
                  disabled={!editingBadge.isNew}
                  placeholder="otomatis dari label"
                  value={editingBadge.item.id}
                  onChange={(e) =>
                    setEditingBadge({
                      ...editingBadge,
                      item: { ...editingBadge.item, id: e.target.value },
                    })
                  }
                  className="input-field disabled:bg-cream-100"
                />
              </div>
              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Warna / Tone
                </label>
                <select
                  value={editingBadge.item.tone}
                  onChange={(e) =>
                    setEditingBadge({
                      ...editingBadge,
                      item: { ...editingBadge.item, tone: e.target.value as BadgeTone },
                    })
                  }
                  className="input-field"
                >
                  <option value="gold">Emas Prada (Gold)</option>
                  <option value="navy">Navy Benhur (Navy)</option>
                  <option value="soga">Cokelat Soga (Soga)</option>
                  <option value="success">Hijau Status (Success)</option>
                </select>
              </div>
              <div className="pt-1">
                <span className="font-sans text-xs text-ink-muted mr-2">Preview:</span>
                <span className={getBadgeClassName(editingBadge.item.tone)}>
                  {editingBadge.item.label || 'Preview Badge'}
                </span>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-cream-200">
                <button
                  type="button"
                  onClick={() => setEditingBadge(null)}
                  className="btn-secondary"
                >
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  <Save size={14} /> Simpan Badge
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Edit Uniform Color */}
      {editingColor && (
        <div className="fixed inset-0 z-50 bg-navy-900/50 flex items-center justify-center p-4">
          <div className="bg-cream-50 rounded-2xl border border-cream-200 max-w-md w-full p-6 shadow-bb-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-2xl text-navy-900">
                {editingColor.isNew ? 'Tambah Warna Seragam' : 'Edit Warna Seragam'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingColor(null)}
                className="p-1 text-ink-muted hover:text-navy-900"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveColor} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Nama Warna *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingColor.item.label}
                    onChange={(e) =>
                      setEditingColor({
                        ...editingColor,
                        item: { ...editingColor.item, label: e.target.value },
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    ID
                  </label>
                  <input
                    type="text"
                    disabled={!editingColor.isNew}
                    placeholder="otomatis"
                    value={editingColor.item.id}
                    onChange={(e) =>
                      setEditingColor({
                        ...editingColor,
                        item: { ...editingColor.item, id: e.target.value },
                      })
                    }
                    className="input-field disabled:bg-cream-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Warna Kain
                  </label>
                  <input
                    type="color"
                    value={editingColor.item.hex}
                    onChange={(e) =>
                      setEditingColor({
                        ...editingColor,
                        item: { ...editingColor.item, hex: e.target.value },
                      })
                    }
                    className="w-full h-11 rounded-lg border border-cream-200 cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Garis Motif
                  </label>
                  <input
                    type="color"
                    value={editingColor.item.motifStroke}
                    onChange={(e) =>
                      setEditingColor({
                        ...editingColor,
                        item: { ...editingColor.item, motifStroke: e.target.value },
                      })
                    }
                    className="w-full h-11 rounded-lg border border-cream-200 cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Aksen Kancing
                  </label>
                  <input
                    type="color"
                    value={editingColor.item.accentColor}
                    onChange={(e) =>
                      setEditingColor({
                        ...editingColor,
                        item: { ...editingColor.item, accentColor: e.target.value },
                      })
                    }
                    className="w-full h-11 rounded-lg border border-cream-200 cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-cream-200">
                <button
                  type="button"
                  onClick={() => setEditingColor(null)}
                  className="btn-secondary"
                >
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  <Save size={14} /> Simpan Warna
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
