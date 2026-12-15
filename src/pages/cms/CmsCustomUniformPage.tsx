import { useEffect, useState } from 'react'
import { Save, Check, RotateCcw, Plus, Trash2, ArrowUp, ArrowDown } from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import ImageUploader from '@/components/cms/ImageUploader'
import {
  defaultCustomUniformPageContent,
  type CustomUniformPageContent,
} from '@/data/customUniform'

type TabKey = 'hero' | 'process' | 'form' | 'logos'

export default function CmsCustomUniformPage() {
  const { data, saveCustomUniformPage, saveInstitutionLogos } = useCms()
  const [form, setForm] = useState<CustomUniformPageContent>(data.customUniformPage)
  const [logos, setLogos] = useState(data.institutionLogos)
  const [activeTab, setActiveTab] = useState<TabKey>('hero')
  const [savedToast, setSavedToast] = useState(false)

  useEffect(() => {
    document.title = `Kelola Custom Uniform | ${data.site.name} CMS`
  }, [data.site.name])

  useEffect(() => {
    setForm(data.customUniformPage)
  }, [data.customUniformPage])

  useEffect(() => setLogos(data.institutionLogos), [data.institutionLogos])

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    saveCustomUniformPage(form)
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 2500)
  }

  function handleReset() {
    if (!window.confirm('Kembalikan konten halaman Custom Uniform ke default?')) return
    setForm(defaultCustomUniformPageContent)
    saveCustomUniformPage(defaultCustomUniformPageContent)
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 2500)
  }

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'hero', label: 'Hero & Konfigurator' },
    { key: 'process', label: 'Cara Kerja & Portofolio' },
    { key: 'form', label: 'Formulir & FAQ' },
    { key: 'logos', label: 'Logo Instansi' },
  ]

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-navy-900">Kelola Custom Uniform</h1>
          <p className="font-sans text-sm text-ink-muted">
            Atur konten halaman <code className="text-soga-500">/custom-uniform</code>: hero,
            konfigurator, cara kerja, portofolio, dan formulir konsultasi.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="btn-secondary min-h-[40px] px-4 text-xs self-start"
        >
          <RotateCcw size={13} /> Reset Default
        </button>
      </div>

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

      <form onSubmit={handleSave} className="space-y-6">
        {activeTab === 'logos' && (
          <div className="space-y-5">
            <div className="bb-card p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-xl text-navy-900">Logo Instansi</h2>
                  <p className="font-sans text-sm text-ink-muted mt-1">Logo tampil setelah hero, bergerak otomatis, dan berhenti saat diarahkan atau difokuskan.</p>
                </div>
                <button type="button" className="btn-secondary min-h-[40px] px-4 text-xs" onClick={() => setLogos((items) => [...items, { id: `logo-${Date.now()}`, name: '', altText: '', logoUrl: '', active: true }])}>
                  <Plus size={14} /> Tambah Logo
                </button>
              </div>
              {logos.length === 0 && <p className="text-sm text-ink-muted py-4">Belum ada logo. Tambahkan logo instansi untuk ditampilkan pada halaman.</p>}
              <div className="space-y-4">
                {logos.map((logo, index) => (
                  <div key={logo.id} className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_2fr_auto] items-end gap-3 rounded-xl border border-cream-200 bg-cream-50 p-4">
                    <label className="font-sans text-xs font-semibold text-navy-900 space-y-1">
                      <span>Nama Instansi</span>
                      <input className="input-field" value={logo.name} onChange={(event) => setLogos((items) => items.map((item) => item.id === logo.id ? { ...item, name: event.target.value } : item))} required />
                    </label>
                    <label className="font-sans text-xs font-semibold text-navy-900 space-y-1">
                      <span>Teks alternatif</span>
                      <input className="input-field" value={logo.altText} onChange={(event) => setLogos((items) => items.map((item) => item.id === logo.id ? { ...item, altText: event.target.value } : item))} placeholder={logo.name || 'Nama instansi'} />
                    </label>
                    <ImageUploader label="File / URL Logo" value={logo.logoUrl} onChange={(logoUrl) => setLogos((items) => items.map((item) => item.id === logo.id ? { ...item, logoUrl } : item))} />
                    <div className="flex items-center gap-1">
                      <button type="button" aria-label="Pindah ke atas" disabled={index === 0} onClick={() => setLogos((items) => { const copy = [...items]; [copy[index - 1], copy[index]] = [copy[index], copy[index - 1]]; return copy })} className="p-2 text-navy-800 hover:bg-white rounded disabled:opacity-30"><ArrowUp size={15} /></button>
                      <button type="button" aria-label="Pindah ke bawah" disabled={index === logos.length - 1} onClick={() => setLogos((items) => { const copy = [...items]; [copy[index + 1], copy[index]] = [copy[index], copy[index + 1]]; return copy })} className="p-2 text-navy-800 hover:bg-white rounded disabled:opacity-30"><ArrowDown size={15} /></button>
                      <button type="button" aria-label="Hapus logo" onClick={() => setLogos((items) => items.filter((item) => item.id !== logo.id))} className="p-2 text-status-error hover:bg-white rounded"><Trash2 size={15} /></button>
                    </div>
                    <label className="inline-flex items-center gap-2 font-sans text-xs text-navy-900 lg:col-span-4">
                      <input type="checkbox" checked={logo.active} onChange={(event) => setLogos((items) => items.map((item) => item.id === logo.id ? { ...item, active: event.target.checked } : item))} /> Tampilkan di halaman
                    </label>
                  </div>
                ))}
              </div>
              <button type="button" className="btn-primary" onClick={() => saveInstitutionLogos(logos)}><Save size={15} /> Simpan Logo</button>
            </div>
          </div>
        )}
        {activeTab === 'hero' && (
          <>
            <div className="bb-card p-6 space-y-4">
              <h2 className="font-serif text-xl text-navy-900">1. Hero Section</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Label Atas
                  </label>
                  <input
                    type="text"
                    value={form.hero.label}
                    onChange={(e) =>
                      setForm({ ...form, hero: { ...form.hero, label: e.target.value } })
                    }
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Teks Tombol CTA
                  </label>
                  <input
                    type="text"
                    value={form.hero.ctaText}
                    onChange={(e) =>
                      setForm({ ...form, hero: { ...form.hero, ctaText: e.target.value } })
                    }
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Judul Hero
                </label>
                <input
                  type="text"
                  value={form.hero.title}
                  onChange={(e) =>
                    setForm({ ...form, hero: { ...form.hero, title: e.target.value } })
                  }
                  className="input-field"
                />
              </div>
              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Deskripsi Hero
                </label>
                <textarea
                  rows={2}
                  value={form.hero.description}
                  onChange={(e) =>
                    setForm({ ...form, hero: { ...form.hero, description: e.target.value } })
                  }
                  className="input-field py-2.5"
                />
              </div>
            </div>

            <div className="bb-card p-6 space-y-4">
              <h2 className="font-serif text-xl text-navy-900">2. Konfigurator Interaktif</h2>
              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Judul Konfigurator
                </label>
                <input
                  type="text"
                  value={form.configurator.title}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      configurator: { ...form.configurator, title: e.target.value },
                    })
                  }
                  className="input-field"
                />
              </div>
              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Subjudul Konfigurator
                </label>
                <textarea
                  rows={2}
                  value={form.configurator.subtitle}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      configurator: { ...form.configurator, subtitle: e.target.value },
                    })
                  }
                  className="input-field py-2.5"
                />
              </div>
              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Disclaimer Preview
                </label>
                <input
                  type="text"
                  value={form.configurator.disclaimer}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      configurator: { ...form.configurator, disclaimer: e.target.value },
                    })
                  }
                  className="input-field"
                />
              </div>
            </div>
          </>
        )}

        {activeTab === 'process' && (
          <>
            <div className="bb-card p-6 space-y-4">
              <h2 className="font-serif text-xl text-navy-900">3. Cara Kerja (4 Langkah)</h2>
              <input
                type="text"
                value={form.process.title}
                onChange={(e) =>
                  setForm({ ...form, process: { ...form.process, title: e.target.value } })
                }
                className="input-field"
              />
              <div className="space-y-2.5">
                {form.process.steps.map((step, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <input
                      type="text"
                      value={step.title}
                      onChange={(e) => {
                        const next = [...form.process.steps]
                        next[idx] = { ...next[idx], title: e.target.value }
                        setForm({ ...form, process: { ...form.process, steps: next } })
                      }}
                      className="input-field sm:col-span-1 text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={step.desc}
                      onChange={(e) => {
                        const next = [...form.process.steps]
                        next[idx] = { ...next[idx], desc: e.target.value }
                        setForm({ ...form, process: { ...form.process, steps: next } })
                      }}
                      className="input-field sm:col-span-3 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="bb-card p-6 space-y-4">
              <h2 className="font-serif text-xl text-navy-900">4. Portofolio</h2>
              <label className="inline-flex items-center gap-2 font-sans text-sm text-navy-900 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.portfolioSection.show}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      portfolioSection: { ...form.portfolioSection, show: e.target.checked },
                    })
                  }
                />
                Tampilkan section Portofolio di Custom Uniform
              </label>
              <input
                type="text"
                value={form.portfolioSection.title}
                onChange={(e) =>
                  setForm({
                    ...form,
                    portfolioSection: { ...form.portfolioSection, title: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
          </>
        )}

        {activeTab === 'form' && (
          <div className="bb-card p-6 space-y-4">
            <h2 className="font-serif text-xl text-navy-900">5. Formulir Konsultasi & FAQ</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Judul Formulir
                </label>
                <input
                  type="text"
                  value={form.inquiryForm.title}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      inquiryForm: { ...form.inquiryForm, title: e.target.value },
                    })
                  }
                  className="input-field"
                />
              </div>
              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Opsi Jenis Seragam (pisah koma)
                </label>
                <input
                  type="text"
                  value={form.inquiryForm.kebutuhanOptions.join(', ')}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      inquiryForm: {
                        ...form.inquiryForm,
                        kebutuhanOptions: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                  className="input-field"
                />
              </div>
            </div>
            <div>
              <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                Judul FAQ
              </label>
              <input
                type="text"
                value={form.faqSection.title}
                onChange={(e) =>
                  setForm({
                    ...form,
                    faqSection: { ...form.faqSection, title: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
          </div>
        )}

        <div className="flex items-center gap-4">
          <button type="submit" className="btn-primary">
            <Save size={15} /> Simpan Custom Uniform
          </button>
          {savedToast && (
            <span className="inline-flex items-center gap-1 font-sans text-xs text-status-success font-medium">
              <Check size={14} /> Halaman Custom Uniform berhasil diperbarui!
            </span>
          )}
        </div>
      </form>
    </div>
  )
}
