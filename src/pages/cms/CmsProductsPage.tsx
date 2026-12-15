import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Search, Star, X } from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import ImageUploader from '@/components/cms/ImageUploader'
import { getBadgeClassName } from '@/data/masterData'
import {
  formatPrice,
  type Product,
  type ProductBadge,
  type ProductCategory,
} from '@/data/products'

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

function emptyProduct(): Product {
  return {
    id: `p-${Date.now()}`,
    slug: '',
    name: '',
    category: 'daster',
    price: 0,
    images: [],
    description: '',
    sizes: [],
    variants: [],
    shopeeUrl: '',
    featured: false,
    createdAt: new Date().toISOString().slice(0, 10),
  }
}

export default function CmsProductsPage() {
  const { data, saveProduct, deleteProduct } = useCms()
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState<'all' | ProductCategory>('all')
  const [editing, setEditing] = useState<Product | null>(null)
  const [imagesText, setImagesText] = useState('')
  const [sizesText, setSizesText] = useState('')
  const [variantsText, setVariantsText] = useState('')

  useEffect(() => {
    document.title = `Kelola Produk | ${data.site.name} CMS`
  }, [data.site.name])

  const filtered = data.products.filter((p) => {
    const matchCat = catFilter === 'all' || p.category === catFilter
    const q = search.toLowerCase().trim()
    const matchQ =
      !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    return matchCat && matchQ
  })

  function openNew() {
    const prod = emptyProduct()
    setEditing(prod)
    setImagesText(prod.images.join('\n'))
    setSizesText((prod.sizes ?? []).join(', '))
    setVariantsText((prod.variants ?? []).join(', '))
  }

  function openEdit(prod: Product) {
    setEditing({ ...prod })
    setImagesText(prod.images.join('\n'))
    setSizesText((prod.sizes ?? []).join(', '))
    setVariantsText((prod.variants ?? []).join(', '))
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!editing) return

    const images = imagesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)

    const sizes = sizesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const variants = variantsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const finalProduct: Product = {
      ...editing,
      slug: editing.slug.trim() || slugify(editing.name) || editing.id,
      images,
      sizes: sizes.length > 0 ? sizes : undefined,
      variants: variants.length > 0 ? variants : undefined,
      shopeeUrl: editing.shopeeUrl?.trim() || undefined,
    }

    saveProduct(finalProduct)
    setEditing(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-navy-900">Kelola Produk</h1>
          <p className="font-sans text-sm text-ink-muted">
            Tambah, ubah, atau hapus produk showcase ({data.products.length} produk). Pembelian
            diarahkan ke link Shopee masing-masing.
          </p>
        </div>
        <button onClick={openNew} className="btn-primary self-start">
          <Plus size={16} /> Tambah Produk
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            placeholder="Cari nama atau deskripsi produk..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value as 'all' | ProductCategory)}
          className="input-field sm:w-48"
        >
          <option value="all">Semua Kategori</option>
          {data.masterData.categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bb-card overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-cream-200 bg-cream-100/70">
              <th className="py-3 px-4 font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Produk
              </th>
              <th className="py-3 px-4 font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Kategori
              </th>
              <th className="py-3 px-4 font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Harga
              </th>
              <th className="py-3 px-4 font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Label
              </th>
              <th className="py-3 px-4 font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted text-right">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-200">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-cream-100/40">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-11 h-14 object-cover rounded-lg bg-cream-100 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-sans text-sm font-semibold text-navy-900 truncate max-w-xs">
                        {p.name}
                      </p>
                      <p className="font-sans text-xs text-ink-muted truncate max-w-xs">
                        /{p.slug}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 font-sans text-sm text-navy-900 capitalize">{p.category}</td>
                <td className="py-3 px-4 font-serif text-sm font-bold text-navy-800">
                  {formatPrice(p.price)}
                </td>
                <td className="py-3 px-4">
                  <div className="flex flex-wrap gap-1.5">
                    {(() => {
                      const badgeObj = p.badge
                        ? data.masterData.badges.find((b) => b.id === p.badge)
                        : undefined
                      return badgeObj ? (
                        <span className={getBadgeClassName(badgeObj.tone)}>{badgeObj.label}</span>
                      ) : null
                    })()}
                    {p.featured && (
                      <span className="inline-flex items-center gap-1 bb-badge bg-gold-100 text-soga-700">
                        <Star size={10} /> Favorit
                      </span>
                    )}
                  </div>
                </td>
                <td className="py-3 px-4 text-right whitespace-nowrap">
                  <button
                    onClick={() => openEdit(p)}
                    className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-navy-800 hover:text-soga-500 mr-3"
                  >
                    <Pencil size={13} /> Edit
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Hapus produk "${p.name}"?`)) deleteProduct(p.id)
                    }}
                    className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-status-error hover:underline"
                  >
                    <Trash2 size={13} /> Hapus
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="py-10 text-center font-sans text-sm text-ink-muted">
                  Tidak ada produk yang cocok.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Form */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-navy-900/50 flex items-center justify-center p-4">
          <div className="bg-cream-50 rounded-2xl border border-cream-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-bb-lg">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-2xl text-navy-900">
                {data.products.some((p) => p.id === editing.id) ? 'Edit Produk' : 'Tambah Produk'}
              </h2>
              <button
                onClick={() => setEditing(null)}
                className="p-1 text-ink-muted hover:text-navy-800"
                aria-label="Tutup"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Nama Produk *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Slug URL (opsional)
                  </label>
                  <input
                    type="text"
                    placeholder="otomatis dari nama"
                    value={editing.slug}
                    onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Kategori
                  </label>
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({ ...editing, category: e.target.value as ProductCategory })
                    }
                    className="input-field"
                  >
                    {data.masterData.categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Harga (Rp) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={editing.price}
                    onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Badge
                  </label>
                  <select
                    value={editing.badge || ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        badge: (e.target.value || undefined) as ProductBadge | undefined,
                      })
                    }
                    className="input-field"
                  >
                    <option value="">Tanpa Badge</option>
                    {data.masterData.badges.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Link Produk Shopee (kosongkan untuk fallback ke toko utama)
                </label>
                <input
                  type="url"
                  placeholder={data.site.shopee}
                  value={editing.shopeeUrl || ''}
                  onChange={(e) => setEditing({ ...editing, shopeeUrl: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Deskripsi *
                </label>
                <textarea
                  rows={3}
                  required
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="input-field py-2.5"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Ukuran (pisah koma atau klik preset)
                  </label>
                  <input
                    type="text"
                    placeholder="S, M, L, XL"
                    value={sizesText}
                    onChange={(e) => setSizesText(e.target.value)}
                    className="input-field"
                  />
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {data.masterData.sizePresets.map((preset) => {
                      const current = sizesText
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean)
                      const active = current.includes(preset)
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            const next = active
                              ? current.filter((x) => x !== preset)
                              : [...current, preset]
                            setSizesText(next.join(', '))
                          }}
                          className={`font-sans text-[11px] px-2 py-0.5 rounded-full border ${
                            active
                              ? 'bg-navy-800 text-cream-100 border-navy-800'
                              : 'bg-white text-ink-muted border-cream-200'
                          }`}
                        >
                          {preset}
                        </button>
                      )
                    })}
                  </div>
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Varian Motif / Warna (pisah koma)
                  </label>
                  <input
                    type="text"
                    placeholder="Navy Emas, Soga Klasik"
                    value={variantsText}
                    onChange={(e) => setVariantsText(e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block font-sans text-xs font-semibold text-navy-900">
                    Gambar Produk (Upload atau URL)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setImagesText((prev) => (prev ? `${prev}\n` : '') + '')
                    }
                    className="hidden"
                  />
                </div>
                <ImageUploader
                  label="Tambah / Upload Gambar Utama"
                  value={imagesText.split('\n')[0] || ''}
                  onChange={(url) => {
                    const lines = imagesText
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean)
                    if (lines.length === 0) setImagesText(url)
                    else {
                      lines[0] = url
                      setImagesText(lines.join('\n'))
                    }
                  }}
                />
                <ImageUploader
                  label="Upload Gambar Tambahan (opsional)"
                  value=""
                  showPreview={false}
                  placeholder="Pilih gambar tambahan dari upload atau galeri..."
                  onChange={(url) => {
                    if (!url.trim()) return
                    const lines = imagesText
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean)
                    if (!lines.includes(url.trim())) {
                      setImagesText([...lines, url.trim()].join('\n'))
                    }
                  }}
                />
                {imagesText.split('\n').map((url) => url.trim()).filter(Boolean).length > 0 ? (
                  <div>
                    <p className="font-sans text-[11px] font-semibold text-navy-900 mb-2">
                      Preview foto produk ({imagesText.split('\n').map((url) => url.trim()).filter(Boolean).length})
                    </p>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                      {imagesText.split('\n').map((url) => url.trim()).filter(Boolean).map((url, index) => (
                        <div key={`${url}-${index}`} className="relative group">
                          <img
                            src={url}
                            alt={`Foto ${editing.name || 'produk'} ${index + 1}`}
                            className="w-full aspect-square object-cover rounded-lg border border-cream-200 bg-white"
                            onError={(event) => { event.currentTarget.classList.add('opacity-30') }}
                          />
                          <button
                            type="button"
                            aria-label={`Hapus foto ${index + 1}`}
                            onClick={() => setImagesText((previous) => previous.split('\n').map((item) => item.trim()).filter(Boolean).filter((_, itemIndex) => itemIndex !== index).join('\n'))}
                            className="absolute top-1 right-1 p-1.5 rounded-full bg-white/95 text-status-error shadow opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 size={13} />
                          </button>
                          {index === 0 && <span className="absolute bottom-1 left-1 rounded bg-navy-900/80 px-1.5 py-0.5 text-[9px] text-white">Utama</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="font-sans text-xs text-amber-800">Belum ada foto. Unggah gambar atau tambahkan URL sebelum menyimpan.</p>
                )}
                <div>
                  <label className="block font-sans text-[11px] text-ink-muted mb-1">
                    Daftar URL Gambar (satu per baris)
                  </label>
                  <textarea
                    rows={3}
                    value={imagesText}
                    onChange={(e) => setImagesText(e.target.value)}
                    className="input-field py-2.5 text-xs"
                  />
                </div>
              </div>

              <label className="inline-flex items-center gap-2 font-sans text-sm text-navy-900 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editing.featured)}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                />
                Tampilkan di Pilihan Favorit (Beranda)
              </label>

              <div className="flex justify-end gap-3 pt-4 border-t border-cream-200">
                <button type="button" onClick={() => setEditing(null)} className="btn-secondary">
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  Simpan Produk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
