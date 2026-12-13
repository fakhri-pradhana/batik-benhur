import { useEffect, useState } from 'react'
import { Save, Check, RotateCcw } from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import {
  defaultCustomUniformPageContent,
  type CustomUniformPageContent,
} from '@/data/customUniform'

type TabKey = 'hero' | 'process' | 'form'

export default function CmsCustomUniformPage() {
  const { data, saveCustomUniformPage } = useCms()
  const [form, setForm] = useState<CustomUniformPageContent>(data.customUniformPage)
  const [activeTab, setActiveTab] = useState<TabKey>('hero')
  const [savedToast, setSavedToast] = useState(false)

  useEffect(() => {
    document.title = `Kelola Custom Uniform | ${data.site.name} CMS`
  }, [data.site.name])

  useEffect(() => {
    setForm(data.customUniformPage)
  }, [data.customUniformPage])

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
