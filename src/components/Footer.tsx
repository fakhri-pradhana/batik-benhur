import { Link } from 'react-router-dom'
import { Instagram, ShoppingBag, MessageCircle, MapPin, Clock } from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import KawungPattern from '@/components/KawungPattern'
import Logo from '@/components/Logo'
import { trackEvent } from '@/utils/analytics'

export default function Footer() {
  const { data, buildWhatsAppUrl } = useCms()
  const siteConfig = data.site
  const year = new Date().getFullYear()
  const waUrl = buildWhatsAppUrl(siteConfig.whatsappTemplates.generalContact)

  return (
    <footer className="relative overflow-hidden bg-navy-900 text-cream-100 bb-on-navy">
      <KawungPattern id="bb-kawung-footer" />
      <div className="section-container relative z-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <Logo variant="on-navy" />
            </div>
            <p className="font-sans text-sm text-cream-100/75 leading-relaxed mb-4">
              {siteConfig.tagline} {siteConfig.description}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream-100/70 hover:text-gold-300 transition-colors"
                aria-label="Batik Benhur di Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={siteConfig.shopee}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_shopee', { placement: 'footer_icon', product_id: 'store' })}
                className="text-cream-100/70 hover:text-gold-300 transition-colors"
                aria-label="Batik Benhur di Shopee"
              >
                <ShoppingBag size={20} />
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_inquiry_clicked', { source: 'footer_icon' })}
                className="text-cream-100/70 hover:text-gold-300 transition-colors"
                aria-label="Hubungi via WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-gold-500 mb-4">
              Koleksi
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Semua Produk', to: '/shop' },
                ...data.masterData.categories.map((c) => ({
                  label: c.label,
                  to: `/shop/${c.id}`,
                })),
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="font-sans text-sm text-cream-100/75 hover:text-gold-300 transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-gold-500 mb-4">
              Layanan & Info
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Seragam Custom', to: '/custom-uniform' },
                { label: 'Tentang Kami', to: '/about' },
                { label: 'Kontak', to: '/contact' },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="font-sans text-sm text-cream-100/75 hover:text-gold-300 transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.shopee}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('click_shopee', { placement: 'footer_link', product_id: 'store' })}
                  className="font-sans text-sm text-cream-100/75 hover:text-gold-300 transition-colors"
                >
                  Shopee Resmi
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-gold-500 mb-4">
              Kontak
            </h3>
            <ul className="space-y-3">
              <li className="flex gap-2">
                <MapPin size={15} className="text-gold-300 mt-0.5 flex-shrink-0" />
                <span className="font-sans text-sm text-cream-100/75 leading-relaxed">
                  {siteConfig.address}
                </span>
              </li>
              <li className="flex gap-2">
                <Clock size={15} className="text-gold-300 mt-0.5 flex-shrink-0" />
                <span className="font-sans text-sm text-cream-100/75">
                  {siteConfig.operationalHours}
                </span>
              </li>
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_inquiry_clicked', { source: 'footer_cta' })}
                  className="btn-ghost-dark min-h-[44px] px-5 text-sm mt-2"
                >
                  <MessageCircle size={15} />
                  Hubungi WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-cream-100/15 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-cream-100/60">
            © {year} {siteConfig.name}. Semua hak cipta dilindungi.
          </p>
          <p className="font-sans text-xs text-cream-100/50 italic">
            Merayakan keindahan batik Indonesia.
          </p>
        </div>
      </div>
    </footer>
  )
}
