import { useEffect, useState } from 'react'
import { Save, Check, RotateCcw } from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import { defaultHomePageContent, type HomePageContent } from '@/data/homepage'
import ImageUploader from '@/components/cms/ImageUploader'

type TabKey = 'hero' | 'custom' | 'headers'

export default function CmsHomePage() {
  const { data, saveHomePage } = useCms()
  const [form, setForm] = useState<HomePageContent>(data.homePage)
  const [activeTab, setActiveTab] = useState<TabKey>('hero')
  const [savedToast, setSavedToast] = useState(false)

  useEffect(() => {
    document.title = `Kelola HomePage | ${data.site.name} CMS`
  }, [data.site.name])

  useEffect(() => {
    setForm(data.homePage)
  }, [data.homePage])

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    saveHomePage(form)
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 2500)
  }

  function handleResetHomePage() {
    if (!window.confirm('Kembalikan seluruh konten HomePage ke default?')) return
    setForm(defaultHomePageContent)
    saveHomePage(defaultHomePageContent)
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 2500)
  }

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'hero', label: 'Hero & Kategori' },
    { key: 'custom', label: 'Seragam Custom, Cara Kerja & Keunggulan' },
    { key: 'headers', label: 'Portofolio, FAQ & Final CTA' },
  ]

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-navy-900">Kelola HomePage</h1>
          <p className="font-sans text-sm text-ink-muted">
            Ubah teks, gambar hero, cara kerja, keunggulan, dan CTA di halaman utama.
          </p>
        </div>
        <button
          type="button"
          onClick={handleResetHomePage}
          className="btn-secondary min-h-[40px] px-4 text-xs self-start"
        >
          <RotateCcw size={13} /> Reset HomePage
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
                    Eyebrow / Label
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
              </div>

              <ImageUploader
                label="Gambar Editorial Hero (4:5)"
                value={form.hero.image}
                onChange={(url) =>
                  setForm({ ...form, hero: { ...form.hero, image: url } })
                }
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Baris 1 (Teks Biasa)
                  </label>
                  <input
                    type="text"
                    value={form.hero.headlinePrefix1}
                    onChange={(e) =>
                      setForm({ ...form, hero: { ...form.hero, headlinePrefix1: e.target.value } })
                    }
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Baris 1 (Highlight Emas)
                  </label>
                  <input
                    type="text"
                    value={form.hero.headlineHighlight1}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        hero: { ...form.hero, headlineHighlight1: e.target.value },
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Baris 2 (Teks Biasa)
                  </label>
                  <input
                    type="text"
                    value={form.hero.headlinePrefix2}
                    onChange={(e) =>
                      setForm({ ...form, hero: { ...form.hero, headlinePrefix2: e.target.value } })
                    }
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Baris 2 (Highlight Emas)
                  </label>
                  <input
                    type="text"
                    value={form.hero.headlineHighlight2}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        hero: { ...form.hero, headlineHighlight2: e.target.value },
                      })
                    }
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Subjudul Hero
                </label>
                <textarea
                  rows={2}
                  value={form.hero.subtitle}
                  onChange={(e) =>
                    setForm({ ...form, hero: { ...form.hero, subtitle: e.target.value } })
                  }
                  className="input-field py-2.5"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Tombol Utama (Shopee)
                  </label>
                  <input
                    type="text"
                    value={form.hero.primaryCtaText}
                    onChange={(e) =>
                      setForm({ ...form, hero: { ...form.hero, primaryCtaText: e.target.value } })
                    }
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Tombol Sekunder (Konfigurator)
                  </label>
                  <input
                    type="text"
                    value={form.hero.secondaryCtaText}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        hero: { ...form.hero, secondaryCtaText: e.target.value },
                      })
                    }
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  3 Trust Cues (satu per baris)
                </label>
                <textarea
                  rows={3}
                  value={form.hero.trustCues.join('\n')}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      hero: {
                        ...form.hero,
                        trustCues: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                  className="input-field py-2.5"
                />
              </div>
            </div>

            <div className="bb-card p-6 space-y-4">
              <h2 className="font-serif text-xl text-navy-900">2. Header Kategori & Pilihan Favorit</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Kategori — Label
                  </label>
                  <input
                    type="text"
                    value={form.categorySection.label}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        categorySection: { ...form.categorySection, label: e.target.value },
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Kategori — Judul
                  </label>
                  <input
                    type="text"
                    value={form.categorySection.title}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        categorySection: { ...form.categorySection, title: e.target.value },
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Pilihan Favorit — Judul
                  </label>
                  <input
                    type="text"
                    value={form.featuredSection.title}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        featuredSection: { ...form.featuredSection, title: e.target.value },
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Pilihan Favorit — Subjudul
                  </label>
                  <input
                    type="text"
                    value={form.featuredSection.subtitle}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        featuredSection: { ...form.featuredSection, subtitle: e.target.value },
                      })
                    }
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'custom' && (
          <>
            <div className="bb-card p-6 space-y-4">
              <h2 className="font-serif text-xl text-navy-900">Teaser Seragam Custom</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Label
                  </label>
                  <input
                    type="text"
                    value={form.customUniform.label}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        customUniform: { ...form.customUniform, label: e.target.value },
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Judul
                  </label>
                  <input
                    type="text"
                    value={form.customUniform.title}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        customUniform: { ...form.customUniform, title: e.target.value },
                      })
                    }
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  Deskripsi
                </label>
                <textarea
                  rows={2}
                  value={form.customUniform.description}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      customUniform: { ...form.customUniform, description: e.target.value },
                    })
                  }
                  className="input-field py-2.5"
                />
              </div>
              <div>
                <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                  4 Poin Opsi (satu per baris)
                </label>
                <textarea
                  rows={4}
                  value={form.customUniform.bullets.join('\n')}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      customUniform: {
                        ...form.customUniform,
                        bullets: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                  className="input-field py-2.5"
                />
              </div>
            </div>

            <div className="bb-card p-6 space-y-4">
              <h2 className="font-serif text-xl text-navy-900">Cara Kerja (4 Langkah)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Judul
                  </label>
                  <input
                    type="text"
                    value={form.processTimeline.title}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        processTimeline: { ...form.processTimeline, title: e.target.value },
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Teks Tombol
                  </label>
                  <input
                    type="text"
                    value={form.processTimeline.ctaText}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        processTimeline: { ...form.processTimeline, ctaText: e.target.value },
                      })
                    }
                    className="input-field"
                  />
                </div>
              </div>
              <div className="space-y-2.5">
                {form.processTimeline.steps.map((step, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <input
                      type="text"
                      value={step.title}
                      onChange={(e) => {
                        const next = [...form.processTimeline.steps]
                        next[idx] = { ...next[idx], title: e.target.value }
                        setForm({
                          ...form,
                          processTimeline: { ...form.processTimeline, steps: next },
                        })
                      }}
                      className="input-field sm:col-span-1 text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={step.desc}
                      onChange={(e) => {
                        const next = [...form.processTimeline.steps]
                        next[idx] = { ...next[idx], desc: e.target.value }
                        setForm({
                          ...form,
                          processTimeline: { ...form.processTimeline, steps: next },
                        })
                      }}
                      className="input-field sm:col-span-3 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="bb-card p-6 space-y-4">
              <h2 className="font-serif text-xl text-navy-900">Mengapa Batik Benhur (4 Nilai)</h2>
              <input
                type="text"
                value={form.whyBenhur.title}
                onChange={(e) =>
                  setForm({ ...form, whyBenhur: { ...form.whyBenhur, title: e.target.value } })
                }
                className="input-field"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {form.whyBenhur.values.map((val, idx) => (
                  <div key={idx} className="border border-cream-200 rounded-xl bg-cream-50 p-3 space-y-2">
                    <input
                      type="text"
                      value={val.title}
                      onChange={(e) => {
                        const next = [...form.whyBenhur.values]
                        next[idx] = { ...next[idx], title: e.target.value }
                        setForm({ ...form, whyBenhur: { ...form.whyBenhur, values: next } })
                      }}
                      className="input-field text-xs font-semibold"
                    />
                    <textarea
                      rows={2}
                      value={val.desc}
                      onChange={(e) => {
                        const next = [...form.whyBenhur.values]
                        next[idx] = { ...next[idx], desc: e.target.value }
                        setForm({ ...form, whyBenhur: { ...form.whyBenhur, values: next } })
                      }}
                      className="input-field py-2 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'headers' && (
          <>
            <div className="bb-card p-6 space-y-4">
              <h2 className="font-serif text-xl text-navy-900">Portofolio & FAQ</h2>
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
                Tampilkan section Portofolio di HomePage
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    Portofolio — Judul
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
                <div>
                  <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
                    FAQ — Judul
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
            </div>

            <div className="bb-card p-6 space-y-4">
              <h2 className="font-serif text-xl text-navy-900">Final CTA</h2>
              <input
                type="text"
                value={form.finalCta.title}
                onChange={(e) =>
                  setForm({ ...form, finalCta: { ...form.finalCta, title: e.target.value } })
                }
                className="input-field"
              />
              <textarea
                rows={2}
                value={form.finalCta.description}
                onChange={(e) =>
                  setForm({
                    ...form,
                    finalCta: { ...form.finalCta, description: e.target.value },
                  })
                }
                className="input-field py-2.5"
              />
            </div>
          </>
        )}

        <div className="flex items-center gap-4">
          <button type="submit" className="btn-primary">
            <Save size={15} /> Simpan Konten HomePage
          </button>
          {savedToast && (
            <span className="inline-flex items-center gap-1 font-sans text-xs text-status-success font-medium">
              <Check size={14} /> HomePage berhasil diperbarui!
            </span>
          )}
        </div>
      </form>
    </div>
  )
}
