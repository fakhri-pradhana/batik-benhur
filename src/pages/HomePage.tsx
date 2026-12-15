import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  CheckCircle,
  MessageCircle,
  Sliders,
} from 'lucide-react'
import { defaultUniformConfig } from '@/data/uniformOptions'
import { useCms } from '@/context/CmsContext'
import ProductCard from '@/components/ProductCard'
import ShopeeButton from '@/components/ShopeeButton'
import KawungPattern from '@/components/KawungPattern'
import UniformPreview from '@/components/configurator/UniformPreview'
import { trackEvent } from '@/utils/analytics'

function SectionLabel({ children }: { children: string }) {
  return <span className="inline-block font-sans bb-eyebrow mb-3">{children}</span>
}

// ─── 1. Hero (Navy + Kawung) ────────────────────────────────────────────────

function HeroSection() {
  const { data } = useCms()
  const { hero } = data.homePage

  return (
    <section
      className="hero-interactive relative overflow-hidden bg-navy-800 text-cream-100 bb-on-navy"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`)
        event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`)
      }}
      aria-label={`Hero — ${data.site.name}`}
    >
      <KawungPattern id="bb-kawung-hero" />

      <div className="section-container relative z-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Text */}
          <div className={hero.image ? 'lg:col-span-7' : 'lg:col-span-12'}>
            <SectionLabel>{hero.label}</SectionLabel>
            <h1 className="font-serif text-[40px] sm:text-[52px] lg:text-[64px] text-cream-100 leading-[1.12] mb-6">
              {hero.headlinePrefix1}{' '}
              <span className="italic text-gold-300">{hero.headlineHighlight1}</span>
              <br />
              {hero.headlinePrefix2}{' '}
              <span className="italic text-gold-300">{hero.headlineHighlight2}</span>
            </h1>
            <p className="font-sans text-base sm:text-lg text-cream-100/80 leading-relaxed mb-8 max-w-xl">
              {hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <ShopeeButton placement="hero" label={hero.primaryCtaText} />
              <Link to="/custom-uniform#konfigurator" className="btn-ghost-dark">
                {hero.secondaryCtaText}
              </Link>
            </div>

            {/* 3 short trust cues */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-4 border-t border-cream-100/15">
              {hero.trustCues.map((cue) => (
                <div
                  key={cue}
                  className="flex items-center gap-2 font-sans text-sm text-cream-100/85"
                >
                  <CheckCircle size={15} className="text-gold-500 flex-shrink-0" />
                  <span>{cue}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 4:5 Editorial photo */}
          {hero.image && <div className="lg:col-span-5">
            <div className="relative max-w-md mx-auto lg:max-w-none">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-gold-500/35 shadow-bb-lg bg-navy-900">
                <img
                  hidden={!hero.image}
                  src={hero.image}
                  alt="Koleksi Batik Benhur siap pakai dan seragam custom"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>}
        </div>
      </div>
    </section>
  )
}

// ─── 2. Shop by Category ─────────────────────────────────────────────────────

function ShopByCategorySection() {
  const { data } = useCms()
  const { categorySection } = data.homePage
  const categories = data.masterData.categories
  if (data.products.length === 0 || categories.length === 0) return null

  return (
    <section className="section-padding" aria-label="Kategori produk">
      <div className="section-container">
        <div className="text-center mb-10">
          <SectionLabel>{categorySection.label}</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-[36px] leading-[1.22] text-navy-900">
            {categorySection.title}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop/${cat.id}`}
              className="group relative overflow-hidden aspect-[4/5] rounded-2xl block border border-cream-200 bg-navy-800 hover:shadow-bb-md transition-shadow"
              aria-label={cat.ctaLabel}
            >
              {cat.image && <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-serif text-[28px] leading-[1.28] text-cream-100 mb-1">
                  {cat.label}
                </h3>
                <p className="font-sans text-sm text-cream-100/85 leading-relaxed mb-3">
                  {cat.description}
                </p>
                <span className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-gold-300 group-hover:text-gold-100 transition-colors">
                  {cat.ctaLabel} <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── 3. Pilihan Favorit (Featured Products) ───────────────────────────────────

function FeaturedProductsSection() {
  const { data } = useCms()
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const filters = [
    { id: 'all', label: 'Semua' },
    ...data.masterData.categories.map((c) => ({ id: c.id, label: c.label })),
  ]

  const displayed = (
    activeCategory === 'all'
      ? data.products.filter((p) => p.featured)
      : data.products
          .filter((p) => p.category === activeCategory)
          .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
  ).slice(0, 4)

  if (data.products.length === 0) return null

  return (
    <section className="bg-cream-100 section-padding" aria-label="Pilihan Favorit">
      <div className="section-container">
        <div className="text-center mb-10">
          <SectionLabel>{data.homePage.featuredSection.label}</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-[36px] leading-[1.22] text-navy-900 mb-3">
            {data.homePage.featuredSection.title}
          </h2>
          <p className="font-sans text-base text-ink-muted mb-6">
            {data.homePage.featuredSection.subtitle}
          </p>

          <div
            className="flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Filter kategori produk"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveCategory(f.id)}
                className={`font-sans text-sm font-semibold min-h-[44px] px-5 rounded-full border transition-colors ${
                  activeCategory === f.id
                    ? 'bg-navy-800 text-cream-100 border-navy-800'
                    : 'border-navy-300 text-navy-800 bg-white hover:bg-navy-50'
                }`}
                aria-pressed={activeCategory === f.id}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayed.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              placement="home_featured"
            />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/shop" className="btn-secondary">
            {data.homePage.featuredSection.linkText} <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}

// ─── 4. Seragam Custom Teaser (Navy) ─────────────────────────────────────────

function CustomUniformServiceSection() {
  const { data, buildWhatsAppUrl } = useCms()
  const { customUniform } = data.homePage
  const waUrl = buildWhatsAppUrl(data.site.whatsappTemplates.uniformConsultation)

  return (
    <section
      className="section-padding bg-navy-800 text-cream-100 bb-on-navy"
      aria-label="Layanan seragam batik custom"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <SectionLabel>{customUniform.label}</SectionLabel>
            <h2 className="font-serif text-3xl sm:text-[36px] leading-[1.22] text-cream-100 mb-5">
              {customUniform.title}
            </h2>
            <p className="font-sans text-base text-cream-100/80 leading-relaxed mb-6">
              {customUniform.description}
            </p>
            <ul className="space-y-3 mb-8">
              {customUniform.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-center gap-2.5 font-sans text-base text-cream-100/90"
                >
                  <CheckCircle size={16} className="text-gold-500 flex-shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link to="/custom-uniform#konfigurator" className="btn-primary">
                <Sliders size={16} />
                {customUniform.ctaText}
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_inquiry_clicked', { source: 'home_uniform_teaser' })
                }
                className="btn-ghost-dark"
              >
                <MessageCircle size={16} />
                {customUniform.secondaryCtaText}
              </a>
            </div>
          </div>

          {/* Configurator preview card using real UniformPreview */}
          <div className="lg:col-span-6">
            <Link
              to="/custom-uniform#konfigurator"
              className="block rounded-2xl border border-gold-500/35 bg-navy-900/60 p-5 sm:p-7 hover:border-gold-300 transition-colors group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-gold-300">
                  Konfigurator Seragam
                </span>
                <span className="font-sans text-xs font-semibold text-cream-100/80 group-hover:text-gold-300 transition-colors">
                  Coba Rancang →
                </span>
              </div>
              <UniformPreview config={defaultUniformConfig} />
              <div className="flex flex-wrap gap-2 mt-4">
                {['Pria & Wanita', '3 Kerah', '4 Motif', '6 Warna'].map((tag) => (
                  <span
                    key={tag}
                    className="font-sans text-xs px-3 py-1 rounded-full bg-navy-800 border border-cream-100/15 text-cream-100/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── 5. Cara Kerja (4 Steps) ──────────────────────────────────────────────────

function ProcessTimelineSection() {
  const { data } = useCms()
  const { processTimeline } = data.homePage

  return (
    <section className="section-padding" aria-label="Cara kerja pemesanan seragam">
      <div className="section-container">
        <div className="text-center mb-12">
          <SectionLabel>{processTimeline.label}</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-[36px] leading-[1.22] text-navy-900">
            {processTimeline.title}
          </h2>
        </div>

        <div className="relative">
          <div
            className="hidden lg:block absolute top-11 left-0 right-0 h-px bg-cream-200 mx-28"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {processTimeline.steps.map((step, idx) => (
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

        <div className="text-center mt-10">
          <Link to="/custom-uniform#konfigurator" className="btn-navy">
            {processTimeline.ctaText} <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}

// ─── 6. Mengapa Batik Benhur ──────────────────────────────────────────────────

function WhyBenhurSection() {
  const { data } = useCms()
  const { whyBenhur } = data.homePage

  return (
    <section className="bg-cream-100 section-padding" aria-label="Keunggulan Batik Benhur">
      <div className="section-container">
        <div className="text-center mb-12">
          <SectionLabel>{whyBenhur.label}</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-[36px] leading-[1.22] text-navy-900">
            {whyBenhur.title}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyBenhur.values.map((v, i) => (
            <div key={i} className="bb-card p-6 text-center">
              <div className="font-serif text-4xl text-gold-600/35 mb-3 font-bold">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="font-serif text-lg text-navy-900 mb-2">{v.title}</h3>
              <p className="font-sans text-sm text-ink-muted leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── 7. Portfolio (Conditional) ───────────────────────────────────────────────

function PortfolioSection() {
  const { data } = useCms()
  const portfolioProjects = data.portfolio
  const [selected, setSelected] = useState<string | null>(null)

  if (!data.homePage.portfolioSection.show || portfolioProjects.length === 0) {
    return null
  }

  const selectedProject = portfolioProjects.find((p) => p.id === selected)

  return (
    <section className="section-padding" aria-label="Portofolio seragam custom">
      <div className="section-container">
        <div className="text-center mb-10">
          <SectionLabel>{data.homePage.portfolioSection.label}</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-[36px] leading-[1.22] text-navy-900 mb-3">
            {data.homePage.portfolioSection.title}
          </h2>
          {data.homePage.portfolioSection.note && (
            <p className="font-sans text-sm text-ink-muted">{data.homePage.portfolioSection.note}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioProjects.map((proj) => (
            <button
              key={proj.id}
              onClick={() => setSelected(proj.id)}
              className="group text-left bb-card"
              aria-label={`Lihat detail proyek ${proj.clientName}`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-cream-100 relative">
                <img
                  src={proj.image}
                  alt={`Seragam custom untuk ${proj.clientName}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-900/80 to-transparent p-4">
                  <span className="font-sans text-xs text-cream-100/90">{proj.clientType}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-lg text-navy-900 mb-1 line-clamp-1">
                  {proj.clientName}
                </h3>
                <p className="font-sans text-sm text-ink-muted line-clamp-2 mb-3">
                  {proj.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {proj.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="bb-badge bg-gold-100 text-soga-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-navy-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Detail proyek ${selectedProject.clientName}`}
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
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="font-sans text-xs font-bold text-soga-500 uppercase tracking-[0.14em]">
                    {selectedProject.clientType}
                  </span>
                  <h3 className="font-serif text-2xl text-navy-900 mt-1">
                    {selectedProject.clientName}
                  </h3>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="font-sans text-sm text-ink-muted hover:text-navy-900 px-2 py-1"
                  aria-label="Tutup detail"
                >
                  ✕ Tutup
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-5 py-4 border-y border-cream-200">
                <div>
                  <span className="font-sans text-xs text-ink-muted uppercase">Jumlah</span>
                  <p className="font-sans text-sm text-navy-900 font-semibold">
                    {selectedProject.quantity} potong
                  </p>
                </div>
                <div>
                  <span className="font-sans text-xs text-ink-muted uppercase">Motif</span>
                  <p className="font-sans text-sm text-navy-900 font-semibold">
                    {selectedProject.motif}
                  </p>
                </div>
                <div>
                  <span className="font-sans text-xs text-ink-muted uppercase">Material</span>
                  <p className="font-sans text-sm text-navy-900 font-semibold">
                    {selectedProject.material}
                  </p>
                </div>
                <div>
                  <span className="font-sans text-xs text-ink-muted uppercase">Kategori</span>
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
  )
}

// ─── 8. FAQ (Native Accessible Accordion, Two Groups) ────────────────────────

function FAQSection() {
  const { data } = useCms()
  const faqData = data.faqs
  const [activeTab, setActiveTab] = useState(0)
  if (!faqData.some((category) => category.items.length > 0)) return null

  return (
    <section className="bg-cream-100 section-padding" aria-label="Pertanyaan yang sering diajukan">
      <div className="section-container max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <SectionLabel>{data.homePage.faqSection.label}</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-[36px] leading-[1.22] text-navy-900">
            {data.homePage.faqSection.title}
          </h2>
        </div>

        <div className="flex justify-center gap-2 mb-8" role="tablist" aria-label="Kategori FAQ">
          {faqData.map((cat, idx) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeTab === idx}
              aria-controls={`faq-panel-${cat.id}`}
              onClick={() => setActiveTab(idx)}
              className={`font-sans text-sm font-semibold min-h-[44px] px-6 rounded-full border transition-colors ${
                activeTab === idx
                  ? 'bg-navy-800 text-cream-100 border-navy-800'
                  : 'bg-white text-navy-800 border-navy-300 hover:bg-navy-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {faqData.map((cat, idx) => (
          <div
            key={cat.id}
            id={`faq-panel-${cat.id}`}
            role="tabpanel"
            aria-label={cat.label}
            hidden={activeTab !== idx}
            className="space-y-3"
          >
            {cat.items.map((item) => (
              <details
                key={item.id}
                className="group border border-cream-200 rounded-2xl bg-white overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-sans text-sm font-semibold text-navy-900 select-none">
                  <span>{item.question}</span>
                  <ChevronDown
                    size={16}
                    className="text-ink-muted flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <div className="px-5 pb-4 font-sans text-sm text-ink-muted leading-relaxed border-t border-cream-200 pt-3">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── 9. Final CTA (Navy + Kawung) ────────────────────────────────────────────

function FinalCTASection() {
  const { data } = useCms()
  const { finalCta } = data.homePage

  return (
    <section
      className="relative overflow-hidden bg-navy-800 text-cream-100 bb-on-navy section-padding"
      aria-label="Ajakan bertindak"
    >
      <KawungPattern id="bb-kawung-cta" />
      <div className="section-container relative z-10 max-w-2xl mx-auto text-center">
        <SectionLabel>{finalCta.label}</SectionLabel>
        <h2 className="font-serif text-3xl sm:text-[36px] leading-[1.22] text-cream-100 mb-4">
          {finalCta.title}
        </h2>
        <p className="font-sans text-base text-cream-100/80 leading-relaxed mb-8">
          {finalCta.description}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <ShopeeButton placement="final_cta" label={finalCta.primaryCtaText} />
          <Link to="/custom-uniform#konfigurator" className="btn-ghost-dark">
            {finalCta.secondaryCtaText}
          </Link>
        </div>
      </div>
    </section>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function HomePage() {
  const { data } = useCms()

  useEffect(() => {
    document.title = `${data.site.name} — Batik untuk Keseharian & Identitas`
  }, [data.site.name])

  return (
    <>
      <HeroSection />
      <ShopByCategorySection />
      <FeaturedProductsSection />
      <CustomUniformServiceSection />
      <ProcessTimelineSection />
      <WhyBenhurSection />
      <PortfolioSection />
      <FAQSection />
      <FinalCTASection />
    </>
  )
}
