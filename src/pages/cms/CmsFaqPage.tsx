import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import type { FaqItem } from '@/data/faq'

export default function CmsFaqPage() {
  const { data, saveFaqs } = useCms()
  const [activeCatId, setActiveCatId] = useState(data.faqs[0]?.id || 'retail')
  const [editing, setEditing] = useState<{ catId: string; item: FaqItem } | null>(null)

  useEffect(() => {
    document.title = `Kelola FAQ | ${data.site.name} CMS`
  }, [data.site.name])

  const activeCategory = data.faqs.find((c) => c.id === activeCatId) || data.faqs[0]

  function openNew() {
    if (!activeCategory) return
    setEditing({
      catId: activeCategory.id,
      item: { id: `faq-${Date.now()}`, question: '', answer: '' },
    })
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!editing) return
    const nextFaqs = data.faqs.map((cat) => {
      if (cat.id !== editing.catId) return cat
      const exists = cat.items.some((i) => i.id === editing.item.id)
      return {
        ...cat,
        items: exists
          ? cat.items.map((i) => (i.id === editing.item.id ? editing.item : i))
          : [...cat.items, editing.item],
      }
    })
    saveFaqs(nextFaqs)
    setEditing(null)
  }

  function handleDelete(catId: string, itemId: string) {
    if (!window.confirm('Hapus pertanyaan FAQ ini?')) return
    const nextFaqs = data.faqs.map((cat) =>
      cat.id === catId ? { ...cat, items: cat.items.filter((i) => i.id !== itemId) } : cat
    )
    saveFaqs(nextFaqs)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-navy-900">Kelola FAQ</h1>
          <p className="font-sans text-sm text-ink-muted">
            Atur daftar pertanyaan umum untuk produk retail maupun seragam custom.
          </p>
        </div>
        <button onClick={openNew} className="btn-primary inline-flex items-center gap-2 self-start">
          <Plus size={16} /> Tambah Pertanyaan
        </button>
      </div>

      {/* Category tabs */}
      <div className="flex border-b border-cream-200">
        {data.faqs.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCatId(cat.id)}
            className={`font-sans text-sm font-medium px-5 py-3 border-b-2 transition-colors ${
              activeCategory?.id === cat.id
                ? 'border-navy-800 text-navy-900'
                : 'border-transparent text-ink-muted hover:text-navy-800'
            }`}
          >
            {cat.label} ({cat.items.length})
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-3">
        {activeCategory?.items.map((item) => (
          <div key={item.id} className="bg-cream-50 border border-cream-200 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-sans text-sm font-semibold text-navy-900 mb-1.5">
                  {item.question}
                </h3>
                <p className="font-sans text-sm text-ink-muted leading-relaxed">{item.answer}</p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <button
                  onClick={() => setEditing({ catId: activeCategory.id, item: { ...item } })}
                  className="inline-flex items-center gap-1 font-sans text-xs text-navy-900 hover:text-soga-500"
                >
                  <Pencil size={13} /> Edit
                </button>
                <button
                  onClick={() => handleDelete(activeCategory.id, item.id)}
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
          <div className="bg-cream-50 border border-cream-200 max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-2xl text-navy-900">Edit Pertanyaan FAQ</h2>
              <button onClick={() => setEditing(null)} className="p-1 text-ink-muted hover:text-navy-800">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                  Pertanyaan *
                </label>
                <input
                  type="text"
                  required
                  value={editing.item.question}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      item: { ...editing.item, question: e.target.value },
                    })
                  }
                  className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                />
              </div>
              <div>
                <label className="block font-sans text-xs font-medium text-ink-muted mb-1">
                  Jawaban *
                </label>
                <textarea
                  rows={4}
                  required
                  value={editing.item.answer}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      item: { ...editing.item, answer: e.target.value },
                    })
                  }
                  className="w-full border border-cream-200 bg-white px-3 py-2 font-sans text-sm text-navy-900"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-cream-200">
                <button type="button" onClick={() => setEditing(null)} className="btn-secondary">
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  Simpan FAQ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
