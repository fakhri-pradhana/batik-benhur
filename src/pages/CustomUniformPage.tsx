import { useState, useEffect, useRef } from 'react'
import { MessageCircle, ChevronDown, CheckCircle, AlertCircle } from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import {
  defaultUniformConfig,
  formatUniformWhatsAppMessage,
  type UniformConfig,
} from '@/data/uniformOptions'
import UniformConfigurator from '@/components/configurator/UniformConfigurator'
import { trackEvent } from '@/utils/analytics'

interface InquiryForm {
  nama: string
  perusahaan: string
  whatsapp: string
  email: string
  jumlah: string
  kebutuhan: string
  targetWaktu: string
  deskripsi: string
}

interface InquiryErrors {
  nama?: string
  perusahaan?: string
  whatsapp?: string
  email?: string
  jumlah?: string
  kebutuhan?: string
  targetWaktu?: string
}

export default function CustomUniformPage() {
  const { data, buildWhatsAppUrl } = useCms()
  const portfolioProjects = data.portfolio
  const faqData = data.faqs
  const content = data.customUniformPage
  const institutionLogos = data.institutionLogos.filter((logo) => logo.active && logo.logoUrl)
  const marqueeRef = useRef<HTMLDivElement>(null)
  const marqueeCopyRef = useRef<HTMLDivElement>(null)
  const [logoCycles, setLogoCycles] = useState(1)

  const [uniformConfig, setUniformConfig] = useState<UniformConfig>(defaultUniformConfig)
  const [selectedPortfolio, setSelectedPortfolio] = useState<string | null>(null)
  const [openFaq, setOpenFaq] = useState<string | null>(null)
  const [form, setForm] = useState<InquiryForm>({
    nama: '',
    perusahaan: '',
    whatsapp: '',
    email: '',
    jumlah: '',
    kebutuhan: '',
    targetWaktu: '',
    deskripsi: '',
  })
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [formSubmitted, setFormSubmitted] = useState(false)

  useEffect(() => {
    document.title = `Seragam Batik Custom | ${data.site.name}`
  }, [data.site.name])

  useEffect(() => {
    const viewport = marqueeRef.current
    const copy = marqueeCopyRef.current
    if (!viewport || !copy || institutionLogos.length === 0) return

    const updateCycles = () => {
      const sequenceWidth = copy.scrollWidth / logoCycles
      if (!sequenceWidth) return
      const requiredCycles = Math.ceil(viewport.clientWidth / sequenceWidth) + 1
      setLogoCycles((current) => current === requiredCycles ? current : requiredCycles)
    }

    updateCycles()
    const observer = new ResizeObserver(updateCycles)
    observer.observe(viewport)
    observer.observe(copy)
    return () => observer.disconnect()
  }, [institutionLogos.length, logoCycles])

  const steps = content.process.steps
  const kebutuhanOptions = content.inquiryForm.kebutuhanOptions
  const hasModifiedConfig =
    JSON.stringify(uniformConfig) !== JSON.stringify(defaultUniformConfig)

  function validate(): InquiryErrors {
    const e: InquiryErrors = {}
    if (!form.nama.trim()) e.nama = 'Wajib diisi'
    if (!form.perusahaan.trim()) e.perusahaan = 'Wajib diisi'
    if (!form.whatsapp.trim()) e.whatsapp = 'Wajib diisi'
    else if (!/^(\+62|62|08)[0-9]{8,13}$/.test(form.whatsapp.replace(/[\s-]/g, '')))
      e.whatsapp = 'Format nomor tidak valid'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Format email tidak valid'
    if (!form.jumlah.trim()) e.jumlah = 'Wajib diisi'
    else if (isNaN(Number(form.jumlah)) || Number(form.jumlah) < 1)
      e.jumlah = 'Masukkan angka valid'
    if (!form.kebutuhan) e.kebutuhan = 'Pilih jenis seragam'
    if (!form.targetWaktu.trim()) e.targetWaktu = 'Wajib diisi'
    return e
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const v = validate()
    setErrors(v)
    if (Object.keys(v).length > 0) return

    const lines = [
      'Halo Batik Benhur, saya ingin berkonsultasi mengenai pembuatan seragam batik custom.',
      '',
      '--- DATA KONSULTASI ---',
      `Nama: ${form.nama}`,
      `Perusahaan/Instansi: ${form.perusahaan}`,
      `WhatsApp: ${form.whatsapp}`,
      form.email ? `Email: ${form.email}` : '',
      `Jumlah Pesanan: ${form.jumlah} potong`,
      `Jenis Seragam: ${form.kebutuhan}`,
      `Target Waktu: ${form.targetWaktu}`,
      form.deskripsi ? `\nDeskripsi Kebutuhan:\n${form.deskripsi}` : '',
    ].filter(Boolean)

    if (hasModifiedConfig) {
      lines.push('', '--- LAMPIRAN KONFIGURATOR ---', formatUniformWhatsAppMessage(uniformConfig))
    }

    lines.push('', 'Mohon informasi dan penawaran lebih lanjut. Terima kasih!')

    const url = buildWhatsAppUrl(lines.join('\n'))
    trackEvent('whatsapp_inquiry_clicked', { source: 'inquiry_form' })
    setFormSubmitted(true)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  function updateField(field: keyof InquiryForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field as keyof InquiryErrors]) {
      setErrors((prev) => {
        const n = { ...prev }
        delete n[field as keyof InquiryErrors]
        return n
      })
    }
  }

  const selectedProject = portfolioProjects.find((p) => p.id === selectedPortfolio)
  const customFaq = faqData.find((f) => f.id === 'custom')

  return (
    <>
      {/* 1. Intro Hero */}
      <section className="hero-interactive bg-navy-800 text-cream-100 bb-on-navy py-16 md:py-24" onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`)
        event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`)
      }}>
        <div className="section-container text-center max-w-3xl mx-auto">
          <span className="font-sans bb-eyebrow mb-3 inline-block">{content.hero.label}</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-cream-100 mb-5">
            {content.hero.title}
          </h1>
          <p className="font-sans text-base text-cream-100/80 leading-relaxed mb-8">
            {content.hero.description}
          </p>
          <a href="#konfigurator" className="btn-primary">
            <MessageCircle size={16} /> {content.hero.ctaText}
          </a>
        </div>
      </section>

      {institutionLogos.length > 0 && (
        <section className="bg-white border-y border-cream-200 py-8 md:py-10" aria-label="Instansi yang mempercayai Batik Benhur">
          <div className="section-container">
            <p className="text-center font-sans text-[10px] uppercase tracking-[0.22em] text-ink-muted mb-6">
              Dipercaya berbagai instansi
            </p>
            <div ref={marqueeRef} className="institution-marquee overflow-hidden" tabIndex={0} aria-label="Logo instansi; arahkan kursor atau fokus untuk menghentikan animasi">
              <div className="institution-marquee-track">
                {[0, 1].map((copy) => (
                  <div key={copy} ref={copy === 0 ? marqueeCopyRef : undefined} className="institution-marquee-copy" aria-hidden={copy === 1}>
                    {Array.from({ length: logoCycles }, (_, cycle) => institutionLogos.map((logo) => (
                      <div key={`${copy}-${cycle}-${logo.id}`} className="institution-logo-item">
                        <img src={logo.logoUrl} alt={copy === 0 && cycle === 0 ? (logo.altText || logo.name) : ''} loading="lazy" />
                      </div>
                    )))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. Interactive Configurator */}
      <UniformConfigurator config={uniformConfig} onChangeConfig={setUniformConfig} />

      {/* 3. Process */}
      <section className="bg-cream-100 section-padding" aria-label="Proses pembuatan seragam">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="font-sans bb-eyebrow mb-3 inline-block">{content.process.label}</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy-900">
              {content.process.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <div key={idx} className="bb-card p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-navy-800 text-gold-300 font-serif text-lg font-bold mb-4">
                  {step.no}
                </div>
                <h3 className="font-serif text-xl text-navy-900 mb-2">{step.title}</h3>
                <p className="font-sans text-sm text-ink-muted leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Conditional Portfolio */}
      {content.portfolioSection.show && portfolioProjects.length > 0 && (
        <section className="section-padding" aria-label="Portofolio seragam">
          <div className="section-container">
            <div className="text-center mb-10">
              <span className="font-sans bb-eyebrow mb-3 inline-block">
                {content.portfolioSection.label}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy-900 mb-2">
                {content.portfolioSection.title}
              </h2>
              {content.portfolioSection.note && (
                <p className="font-sans text-sm text-ink-muted">{content.portfolioSection.note}</p>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolioProjects.map((proj) => (
                <button
                  key={proj.id}
                  onClick={() => setSelectedPortfolio(proj.id)}
                  className="group text-left bb-card"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-cream-100">
                    <img
                      src={proj.image}
                      alt={proj.clientName}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <span className="font-sans text-xs font-semibold text-soga-500">
                      {proj.clientType}
                    </span>
                    <h3 className="font-serif text-lg text-navy-900 mt-0.5 mb-1 line-clamp-1">
                      {proj.clientName}
                    </h3>
                    <p className="font-sans text-sm text-ink-muted line-clamp-2">
                      {proj.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {selectedPortfolio && selectedProject && (
            <div
              className="fixed inset-0 z-50 bg-navy-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
              onClick={() => setSelectedPortfolio(null)}
              role="dialog"
              aria-modal="true"
            >
              <div
                className="bg-cream-50 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-bb-lg"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedProject.image}
                  alt={selectedProject.clientName}
                  className="w-full aspect-video object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between mb-4">
                    <div>
                      <span className="font-sans text-xs font-bold text-soga-500 uppercase tracking-[0.14em]">
                        {selectedProject.clientType}
                      </span>
                      <h3 className="font-serif text-2xl text-navy-900 mt-1">
                        {selectedProject.clientName}
                      </h3>
                    </div>
                    <button
                      onClick={() => setSelectedPortfolio(null)}
                      className="font-sans text-sm text-ink-muted hover:text-navy-900"
                    >
                      ✕ Tutup
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-5 py-4 border-y border-cream-200">
                    <div>
                      <span className="font-sans text-xs text-ink-muted uppercase">Jumlah</span>
                      <p className="font-sans text-sm font-semibold text-navy-900">
                        {selectedProject.quantity} potong
                      </p>
                    </div>
                    <div>
                      <span className="font-sans text-xs text-ink-muted uppercase">Motif</span>
                      <p className="font-sans text-sm font-semibold text-navy-900">
                        {selectedProject.motif}
                      </p>
                    </div>
                    <div>
                      <span className="font-sans text-xs text-ink-muted uppercase">Material</span>
                      <p className="font-sans text-sm font-semibold text-navy-900">
                        {selectedProject.material}
                      </p>
                    </div>
                    <div>
                      <span className="font-sans text-xs text-ink-muted uppercase">Tags</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {selectedProject.tags.map((t) => (
                          <span key={t} className="bb-badge bg-cream-100 text-navy-800">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="font-sans text-sm text-ink-muted leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 5. FAQ */}
      {customFaq && customFaq.items.length > 0 && (
        <section className="bg-cream-100 section-padding" aria-label="FAQ Seragam">
          <div className="section-container max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <span className="font-sans bb-eyebrow mb-3 inline-block">
                {content.faqSection.label}
              </span>
              <h2 className="font-serif text-3xl text-navy-900">{content.faqSection.title}</h2>
            </div>
            <dl className="space-y-3">
              {customFaq.items.map((item) => (
                <div
                  key={item.id}
                  className="border border-cream-200 rounded-2xl bg-white overflow-hidden"
                >
                  <dt>
                    <button
                      onClick={() => setOpenFaq(openFaq === item.id ? null : item.id)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                      aria-expanded={openFaq === item.id}
                    >
                      <span className="font-sans text-sm font-semibold text-navy-900">
                        {item.question}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`text-ink-muted flex-shrink-0 transition-transform duration-200 ${
                          openFaq === item.id ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </dt>
                  {openFaq === item.id && (
                    <dd className="px-5 pb-4 font-sans text-sm text-ink-muted leading-relaxed border-t border-cream-200 pt-3 animate-fade-in">
                      {item.answer}
                    </dd>
                  )}
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* 6. Inquiry Form Fallback */}
      <section className="section-padding" id="inquiry-form" aria-label="Formulir Konsultasi">
        <div className="section-container max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <span className="font-sans bb-eyebrow mb-3 inline-block">
              {content.inquiryForm.label}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy-900 mb-3">
              {content.inquiryForm.title}
            </h2>
            <p className="font-sans text-sm text-ink-muted">{content.inquiryForm.subtitle}</p>
          </div>

          {formSubmitted ? (
            <div className="bb-card p-8 text-center">
              <CheckCircle size={40} className="text-status-success mx-auto mb-4" />
              <h3 className="font-serif text-2xl text-navy-900 mb-2">
                {content.inquiryForm.successTitle}
              </h3>
              <p className="font-sans text-sm text-ink-muted mb-5 leading-relaxed">
                {content.inquiryForm.successMessage}
              </p>
              <button onClick={() => setFormSubmitted(false)} className="btn-secondary">
                Kirim Permintaan Lain
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="bb-card p-6 sm:p-8 space-y-4">
              {hasModifiedConfig && (
                <div className="rounded-xl bg-navy-50 border border-navy-100 px-4 py-3 font-sans text-xs text-navy-800">
                  Spesifikasi dari konfigurator di atas akan ikut terlampir otomatis saat Anda
                  mengirim formulir ini.
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-sm font-semibold text-navy-900 mb-1.5">
                    Nama *
                  </label>
                  <input
                    type="text"
                    value={form.nama}
                    onChange={(e) => updateField('nama', e.target.value)}
                    className={`input-field ${errors.nama ? 'border-status-error' : ''}`}
                    placeholder="Nama lengkap"
                  />
                  {errors.nama && (
                    <p className="text-xs text-status-error mt-1 flex items-center gap-1">
                      <AlertCircle size={11} />
                      {errors.nama}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block font-sans text-sm font-semibold text-navy-900 mb-1.5">
                    Perusahaan / Instansi *
                  </label>
                  <input
                    type="text"
                    value={form.perusahaan}
                    onChange={(e) => updateField('perusahaan', e.target.value)}
                    className={`input-field ${errors.perusahaan ? 'border-status-error' : ''}`}
                    placeholder="Nama organisasi"
                  />
                  {errors.perusahaan && (
                    <p className="text-xs text-status-error mt-1 flex items-center gap-1">
                      <AlertCircle size={11} />
                      {errors.perusahaan}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-sm font-semibold text-navy-900 mb-1.5">
                    Nomor WhatsApp *
                  </label>
                  <input
                    type="tel"
                    value={form.whatsapp}
                    onChange={(e) => updateField('whatsapp', e.target.value)}
                    className={`input-field ${errors.whatsapp ? 'border-status-error' : ''}`}
                    placeholder="081234567890"
                  />
                  {errors.whatsapp && (
                    <p className="text-xs text-status-error mt-1 flex items-center gap-1">
                      <AlertCircle size={11} />
                      {errors.whatsapp}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block font-sans text-sm font-semibold text-navy-900 mb-1.5">
                    Email <span className="text-ink-muted font-normal">(opsional)</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className={`input-field ${errors.email ? 'border-status-error' : ''}`}
                    placeholder="email@example.com"
                  />
                  {errors.email && (
                    <p className="text-xs text-status-error mt-1 flex items-center gap-1">
                      <AlertCircle size={11} />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-sans text-sm font-semibold text-navy-900 mb-1.5">
                    Jumlah Pesanan *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={form.jumlah}
                    onChange={(e) => updateField('jumlah', e.target.value)}
                    className={`input-field ${errors.jumlah ? 'border-status-error' : ''}`}
                    placeholder="Contoh: 30"
                  />
                  {errors.jumlah && (
                    <p className="text-xs text-status-error mt-1 flex items-center gap-1">
                      <AlertCircle size={11} />
                      {errors.jumlah}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block font-sans text-sm font-semibold text-navy-900 mb-1.5">
                    Jenis Seragam *
                  </label>
                  <select
                    value={form.kebutuhan}
                    onChange={(e) => updateField('kebutuhan', e.target.value)}
                    className={`input-field ${errors.kebutuhan ? 'border-status-error' : ''}`}
                  >
                    <option value="">Pilih jenis</option>
                    {kebutuhanOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                  {errors.kebutuhan && (
                    <p className="text-xs text-status-error mt-1 flex items-center gap-1">
                      <AlertCircle size={11} />
                      {errors.kebutuhan}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block font-sans text-sm font-semibold text-navy-900 mb-1.5">
                    Target Waktu *
                  </label>
                  <input
                    type="text"
                    value={form.targetWaktu}
                    onChange={(e) => updateField('targetWaktu', e.target.value)}
                    className={`input-field ${errors.targetWaktu ? 'border-status-error' : ''}`}
                    placeholder="e.g. 1 bulan"
                  />
                  {errors.targetWaktu && (
                    <p className="text-xs text-status-error mt-1 flex items-center gap-1">
                      <AlertCircle size={11} />
                      {errors.targetWaktu}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block font-sans text-sm font-semibold text-navy-900 mb-1.5">
                  Deskripsi Kebutuhan{' '}
                  <span className="text-ink-muted font-normal">(opsional)</span>
                </label>
                <textarea
                  rows={3}
                  value={form.deskripsi}
                  onChange={(e) => updateField('deskripsi', e.target.value)}
                  className="input-field py-3"
                  placeholder="Jelaskan kebutuhan seragam Anda secara detail..."
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                <MessageCircle size={16} /> {content.inquiryForm.submitText}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
