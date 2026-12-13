import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Package,
  Briefcase,
  MessageSquareQuote,
  HelpCircle,
  Download,
  Upload,
  RotateCcw,
  ArrowRight,
  Star,
} from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import { formatPrice } from '@/data/products'

export default function CmsDashboardPage() {
  const { data, resetToDefaults, importCmsData } = useCms()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  useEffect(() => {
    document.title = `Dashboard CMS | ${data.site.name}`
  }, [data.site.name])

  const totalFaqItems = data.faqs.reduce((sum, cat) => sum + cat.items.length, 0)
  const featuredCount = data.products.filter((p) => p.featured).length

  const stats = [
    {
      label: 'Total Produk',
      value: data.products.length,
      sub: `${featuredCount} produk unggulan`,
      icon: Package,
      to: '/cms/products',
    },
    {
      label: 'Proyek Portofolio',
      value: data.portfolio.length,
      sub: 'Seragam custom',
      icon: Briefcase,
      to: '/cms/portfolio',
    },
    {
      label: 'Testimoni',
      value: data.testimonials.length,
      sub: 'Ulasan pelanggan',
      icon: MessageSquareQuote,
      to: '/cms/testimonials',
    },
    {
      label: 'Pertanyaan FAQ',
      value: totalFaqItems,
      sub: `${data.faqs.length} kategori`,
      icon: HelpCircle,
      to: '/cms/faq',
    },
  ]

  function handleExport() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `batik-benhur-cms-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setStatusMsg({ type: 'ok', text: 'Backup JSON berhasil diunduh.' })
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const ok = importCmsData(String(reader.result || ''))
      setStatusMsg(
        ok
          ? { type: 'ok', text: 'Data CMS berhasil diimpor dan diterapkan.' }
          : { type: 'err', text: 'Format file JSON tidak valid.' }
      )
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  async function handleReset() {
    if (!window.confirm('Kembalikan seluruh data CMS ke pengaturan bawaan?')) return
    await resetToDefaults()
    setStatusMsg({ type: 'ok', text: 'Data berhasil dikembalikan ke default.' })
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl text-navy-900 mb-1">Dashboard CMS</h1>
        <p className="font-sans text-sm text-ink-muted">
          Kelola produk, portofolio, testimoni, FAQ, dan informasi toko{' '}
          <strong className="text-navy-900">{data.site.name}</strong>. Perubahan langsung tersinkron
          dengan website utama.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="bg-cream-50 border border-cream-200 p-5 hover:border-navy-500 transition-all group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-sans text-xs uppercase tracking-wider text-ink-muted">
                {s.label}
              </span>
              <s.icon size={18} className="text-soga-500" />
            </div>
            <p className="font-serif text-3xl text-navy-900 mb-1">{s.value}</p>
            <div className="flex items-center justify-between">
              <span className="font-sans text-xs text-ink-muted">{s.sub}</span>
              <ArrowRight
                size={14}
                className="text-navy-300 group-hover:text-navy-800 group-hover:translate-x-0.5 transition-all"
              />
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Products & Site Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-cream-50 border border-cream-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl text-navy-900">Produk Terbaru</h2>
            <Link to="/cms/products" className="font-sans text-xs text-soga-500 hover:underline">
              Kelola Semua →
            </Link>
          </div>
          <div className="divide-y divide-cream-200">
            {data.products.slice(0, 5).map((p) => (
              <div key={p.id} className="py-3 flex items-center gap-3">
                <img
                  src={p.images[0]}
                  alt={p.name}
                  className="w-11 h-11 object-cover bg-cream-100 flex-shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-sans text-sm font-medium text-navy-900 truncate">{p.name}</p>
                  <p className="font-sans text-xs text-ink-muted capitalize">
                    {p.category} · {formatPrice(p.price)}
                  </p>
                </div>
                {p.featured && (
                  <span className="inline-flex items-center gap-1 font-sans text-[11px] bg-gold-100 text-soga-500 px-2 py-0.5">
                    <Star size={11} /> Unggulan
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Backup & Restore */}
        <div className="bg-cream-50 border border-cream-200 p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-serif text-xl text-navy-900 mb-2">Backup & Sinkronisasi</h2>
            <p className="font-sans text-xs text-ink-muted leading-relaxed mb-5">
              Simpan cadangan seluruh konten dalam format JSON atau pulihkan dari file cadangan.
            </p>

            {statusMsg && (
              <div
                className={`mb-4 px-3 py-2 font-sans text-xs border ${
                  statusMsg.type === 'ok'
                    ? 'bg-status-success/10 border-status-success/30 text-navy-900'
                    : 'bg-red-50 border-status-error text-status-error'
                }`}
              >
                {statusMsg.text}
              </div>
            )}

            <div className="space-y-2.5">
              <button
                onClick={handleExport}
                className="w-full flex items-center justify-center gap-2 border border-cream-200 px-4 py-2.5 font-sans text-xs font-medium text-navy-900 hover:bg-navy-700 hover:text-cream-50 transition-colors"
              >
                <Download size={14} /> Export Data JSON
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 border border-cream-200 px-4 py-2.5 font-sans text-xs font-medium text-navy-900 hover:bg-navy-700 hover:text-cream-50 transition-colors"
              >
                <Upload size={14} /> Import Data JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleImport}
                className="hidden"
              />

              <button
                onClick={handleReset}
                className="w-full flex items-center justify-center gap-2 border border-status-error px-4 py-2.5 font-sans text-xs font-medium text-status-error hover:bg-red-50 transition-colors"
              >
                <RotateCcw size={14} /> Reset ke Data Default
              </button>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-cream-200">
            <p className="font-sans text-[11px] text-ink-muted">
              WhatsApp Aktif: <strong className="text-navy-900">+{data.site.whatsappNumber}</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
