import { useEffect } from 'react'
import { MessageCircle, Instagram, ShoppingBag, MapPin, Clock, Phone, Mail } from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import { trackEvent } from '@/utils/analytics'

export default function ContactPage() {
  const { data, buildWhatsAppUrl } = useCms()
  const siteConfig = data.site

  useEffect(() => {
    document.title = `Kontak | ${siteConfig.name}`
  }, [siteConfig.name])

  const waUrl = buildWhatsAppUrl(siteConfig.whatsappTemplates.generalContact)

  const channels = [
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: siteConfig.whatsappNumber.replace(/^62/, '+62 '),
      href: waUrl,
      desc: 'Chat langsung dengan tim kami',
      primary: true,
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@batikbenhur',
      href: siteConfig.instagram,
      desc: 'Ikuti koleksi dan update terbaru',
    },
    {
      icon: ShoppingBag,
      label: 'Shopee',
      value: 'Batik Benhur Official',
      href: siteConfig.shopee,
      desc: 'Belanja di marketplace resmi',
    },
  ]

  return (
    <>
      <section className="bg-navy-800 text-cream-100 bb-on-navy py-20 md:py-28">
        <div className="section-container text-center max-w-3xl mx-auto">
          <span className="font-sans bb-eyebrow mb-3 inline-block">Kontak Kami</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-cream-100 mb-5">Hubungi Batik Benhur</h1>
          <p className="font-sans text-base text-cream-100/80 leading-relaxed">
            Ada pertanyaan tentang produk, ingin konsultasi seragam custom, atau sekadar ingin menyapa? Kami senang mendengar dari Anda.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
            {channels.map((ch) => (
              <a
                key={ch.label}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (ch.label === 'WhatsApp') {
                    trackEvent('whatsapp_inquiry_clicked', { source: 'contact_card' })
                  } else if (ch.label === 'Shopee') {
                    trackEvent('click_shopee', { placement: 'contact_card', product_id: 'store' })
                  }
                }}
                className={`block bb-card p-6 text-center ${
                  ch.primary ? 'bg-cream-100 border-navy-300' : ''
                }`}
              >
                <ch.icon size={28} className="text-gold-600 mx-auto mb-3" />
                <h2 className="font-serif text-lg text-navy-900 mb-1">{ch.label}</h2>
                <p className="font-sans text-sm font-semibold text-navy-800 mb-1">{ch.value}</p>
                <p className="font-sans text-xs text-ink-muted">{ch.desc}</p>
              </a>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h2 className="font-serif text-2xl text-navy-900">Informasi Kontak</h2>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <MapPin size={18} className="text-soga-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-sans text-sm font-medium text-navy-900 mb-0.5">Alamat</p>
                    <p className="font-sans text-sm text-ink-muted">{siteConfig.address}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock size={18} className="text-soga-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-sans text-sm font-medium text-navy-900 mb-0.5">Jam Operasional</p>
                    <p className="font-sans text-sm text-ink-muted">{siteConfig.operationalHours}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone size={18} className="text-gold-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-sans text-sm font-semibold text-navy-900 mb-0.5">Telepon / WhatsApp</p>
                    <p className="font-sans text-sm text-ink-muted">{siteConfig.whatsappNumber.replace(/^62/, '+62 ')}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Mail size={18} className="text-gold-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-sans text-sm font-semibold text-navy-900 mb-0.5">Email</p>
                    <p className="font-sans text-sm text-ink-muted">{siteConfig.email}</p>
                  </div>
                </div>
              </div>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_inquiry_clicked', { source: 'contact_button' })}
                className="btn-primary"
              >
                <MessageCircle size={16} />
                Chat via WhatsApp
              </a>
            </div>

            <div className="bg-cream-100 border border-cream-200 flex items-center justify-center min-h-[300px] text-center p-8">
              <div>
                <MapPin size={36} className="text-navy-300 mx-auto mb-3" />
                <h2 className="font-serif text-lg text-ink-muted mb-1">Peta Lokasi</h2>
                <p className="font-sans text-sm text-ink-muted">Segera Hadir</p>
                <p className="font-sans text-xs text-navy-300 mt-2">Integrasi Google Maps akan ditambahkan pada versi berikutnya.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
