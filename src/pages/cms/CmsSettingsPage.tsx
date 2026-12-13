import { useEffect, useState } from 'react'
import { Save, Check } from 'lucide-react'
import { useCms, type EditableSiteConfig } from '@/context/CmsContext'

export default function CmsSettingsPage() {
  const { data, saveSiteConfig } = useCms()
  const [form, setForm] = useState<EditableSiteConfig>(data.site)
  const [savedToast, setSavedToast] = useState(false)

  useEffect(() => {
    document.title = `Pengaturan Situs | ${data.site.name} CMS`
  }, [data.site.name])

  useEffect(() => {
    setForm(data.site)
  }, [data.site])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    saveSiteConfig(form)
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 2500)
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-serif text-3xl text-navy-900">Pengaturan Situs</h1>
        <p className="font-sans text-sm text-ink-muted">
          Perbarui identitas brand, nomor WhatsApp, tautan Shopee/Instagram, email, dan alamat toko.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bb-card p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
              Nama Brand *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
              Nomor WhatsApp (tanpa +, contoh: 6281234567890)
            </label>
            <input
              type="text"
              value={form.whatsappNumber}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">Tagline</label>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <div>
          <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
            Deskripsi Singkat
          </label>
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="input-field py-2.5"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
              URL Toko Shopee (Default Fallback)
            </label>
            <input
              type="url"
              value={form.shopee}
              onChange={(e) => setForm({ ...form, shopee: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
              URL Instagram
            </label>
            <input
              type="url"
              value={form.instagram}
              onChange={(e) => setForm({ ...form, instagram: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
              Alamat Toko
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
              Jam Operasional
            </label>
            <input
              type="text"
              value={form.operationalHours}
              onChange={(e) => setForm({ ...form, operationalHours: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-cream-200 space-y-3">
          <h2 className="font-serif text-lg text-navy-900">Template Pesan WhatsApp</h2>
          <div>
            <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
              Kontak Umum
            </label>
            <input
              type="text"
              value={form.whatsappTemplates.generalContact}
              onChange={(e) =>
                setForm({
                  ...form,
                  whatsappTemplates: {
                    ...form.whatsappTemplates,
                    generalContact: e.target.value,
                  },
                })
              }
              className="input-field"
            />
          </div>
          <div>
            <label className="block font-sans text-xs font-semibold text-navy-900 mb-1">
              Konsultasi Seragam Custom
            </label>
            <input
              type="text"
              value={form.whatsappTemplates.uniformConsultation}
              onChange={(e) =>
                setForm({
                  ...form,
                  whatsappTemplates: {
                    ...form.whatsappTemplates,
                    uniformConsultation: e.target.value,
                  },
                })
              }
              className="input-field"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 pt-2">
          <button type="submit" className="btn-primary">
            <Save size={15} /> Simpan Pengaturan
          </button>
          {savedToast && (
            <span className="inline-flex items-center gap-1 font-sans text-xs text-status-success font-medium">
              <Check size={14} /> Pengaturan tersimpan!
            </span>
          )}
        </div>
      </form>
    </div>
  )
}
