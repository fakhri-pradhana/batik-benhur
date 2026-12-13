// Central configuration for Batik Benhur (v2 Showcase)
// Update these values before going live

export const siteConfig = {
  name: 'Batik Benhur',
  tagline: 'Batik untuk menemani hari. Batik untuk menyatukan identitas.',
  description:
    'Koleksi batik ready-to-wear (Daster, Gamis, Mukena) di Shopee dan layanan seragam batik custom untuk perusahaan, instansi, dan organisasi.',

  // Business contact — replace with real number before going live
  // Format: country code without +, e.g. '6281234567890'
  whatsappNumber: '6282135222260',
  email: 'benhur.pradhana@gmail.com',

  // Social & marketplace links
  shopeeStoreUrl: 'https://shopee.co.id/batikbenhurpekalongan#product_list',
  instagramUrl: 'https://www.instagram.com/batik.benhur',
  // Legacy aliases for backwards compatibility
  shopee: 'https://shopee.co.id/batikbenhurpekalongan#product_list',
  instagram: 'https://www.instagram.com/batik.benhur',

  // Business address (placeholder)
  address: 'Jl. Slamet No.39, Bendan, Kec. Pekalongan Bar., Kota Pekalongan, Jawa Tengah 51119',
  operationalHours: 'Senin–Sabtu, 08.00–17.00 WIB',

  // WhatsApp message templates
  whatsappTemplates: {
    generalContact:
      'Halo Batik Benhur, saya ingin mengetahui informasi lebih lanjut mengenai produk dan layanan Batik Benhur.',
    uniformConsultation:
      'Halo Batik Benhur, saya tertarik untuk berkonsultasi mengenai pembuatan seragam batik custom untuk organisasi/perusahaan kami.',
  },
} as const

export type SiteConfig = typeof siteConfig

/**
 * Build a WhatsApp URL with a prefilled message.
 * Falls back to https://wa.me/?text=... and logs a warning if the number is not configured.
 */
export function buildWhatsAppUrl(message: string, customNumber?: string): string {
  const number = (customNumber ?? siteConfig.whatsappNumber).trim()
  const encoded = encodeURIComponent(message)
  if (!number) {
    console.warn('[Batik Benhur] whatsappNumber is not configured; falling back to wa.me/?text=')
    return `https://wa.me/?text=${encoded}`
  }
  return `https://wa.me/${number}?text=${encoded}`
}
