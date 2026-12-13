export type ProductCategory = string
export type ProductBadge = string

export interface Product {
  id: string
  slug: string
  name: string
  category: ProductCategory
  price: number // IDR, informational
  images: string[]
  description: string
  sizes?: string[] // informational
  variants?: string[]
  shopeeUrl?: string // falls back to siteConfig.shopeeStoreUrl
  featured?: boolean
  badge?: ProductBadge
  createdAt: string
}

// NOTE: All products below are SAMPLE / DEMO DATA.
// Replace images, descriptions, and shopeeUrl with real Shopee product links before launch.
export const products: Product[] = [
  {
    id: 'p1',
    slug: 'daster-batik-parang-klasik',
    name: 'Daster Batik Parang Klasik',
    category: 'daster',
    price: 95000,
    images: [
      'https://images.unsplash.com/photo-1610189000182-aeff33d2b6f5?w=600&q=80',
      'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=600&q=80',
    ],
    description:
      'Daster batik motif parang klasik dengan potongan longgar yang nyaman untuk aktivitas harian di rumah maupun keluar santai.',
    sizes: ['S', 'M', 'L', 'XL'],
    variants: ['Navy Soga', 'Cokelat Klasik'],
    featured: true,
    badge: 'best-seller',
    createdAt: '2026-10-01',
  },
  {
    id: 'p2',
    slug: 'daster-batik-mega-mendung',
    name: 'Daster Batik Mega Mendung Cirebon',
    category: 'daster',
    price: 115000,
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    ],
    description:
      'Daster motif Mega Mendung khas Cirebon dengan bahan lembut yang jatuh rapi dan terasa sejuk sepanjang hari.',
    sizes: ['M', 'L', 'XL'],
    variants: ['Biru Indigo', 'Marun'],
    featured: true,
    badge: 'new',
    createdAt: '2026-11-10',
  },
  {
    id: 'p3',
    slug: 'daster-batik-sido-mukti',
    name: 'Daster Batik Sido Mukti Premium',
    category: 'daster',
    price: 135000,
    images: [
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80',
    ],
    description:
      'Daster motif Sido Mukti bermakna kemakmuran. Nyaman dipakai sehari-hari dan cocok sebagai bingkisan untuk keluarga.',
    sizes: ['S', 'M', 'L', 'XL'],
    variants: ['Soga Klasik'],
    featured: false,
    createdAt: '2026-09-15',
  },
  {
    id: 'p4',
    slug: 'gamis-batik-kawung-elegan',
    name: 'Gamis Batik Kawung Elegan',
    category: 'gamis',
    price: 285000,
    images: [
      'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&q=80',
      'https://images.unsplash.com/photo-1536766820879-059fec98ec0a?w=600&q=80',
    ],
    description:
      'Gamis batik motif Kawung dengan siluet A-line yang rapi untuk acara semi-formal, kerja, hingga silaturahmi.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: ['Navy Emas', 'Krem Soga'],
    featured: true,
    badge: 'best-seller',
    createdAt: '2026-10-12',
  },
  {
    id: 'p5',
    slug: 'gamis-batik-truntum-modern',
    name: 'Gamis Batik Truntum Modern',
    category: 'gamis',
    price: 310000,
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    ],
    description:
      'Gamis motif Truntum dengan detail lipit lembut di bagian depan, mudah dipadukan dengan hijab polos.',
    sizes: ['M', 'L', 'XL'],
    variants: ['Zaitun', 'Navy'],
    featured: false,
    badge: 'new',
    createdAt: '2026-11-18',
  },
  {
    id: 'p6',
    slug: 'gamis-batik-parang-kontemporer',
    name: 'Gamis Batik Parang Kontemporer',
    category: 'gamis',
    price: 295000,
    images: [
      'https://images.unsplash.com/photo-1536766820879-059fec98ec0a?w=600&q=80',
    ],
    description:
      'Gamis batik motif parang kontemporer dengan bukaan kancing depan yang praktis dan nyaman dipakai seharian.',
    sizes: ['S', 'M', 'L', 'XL'],
    variants: ['Arang', 'Soga'],
    featured: false,
    createdAt: '2026-09-20',
  },
  {
    id: 'p7',
    slug: 'gamis-batik-ceplok-anggun',
    name: 'Gamis Batik Ceplok Anggun',
    category: 'gamis',
    price: 275000,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=600&q=80',
    ],
    description:
      'Gamis motif ceplok geometris yang memberi kesan rapi dan tenang untuk aktivitas harian maupun pengajian.',
    sizes: ['S', 'M', 'L', 'XL'],
    variants: ['Marun', 'Navy'],
    featured: false,
    createdAt: '2026-08-25',
  },
  {
    id: 'p8',
    slug: 'mukena-batik-kawung-travel',
    name: 'Mukena Batik Kawung Travel',
    category: 'mukena',
    price: 215000,
    images: [
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80',
    ],
    description:
      'Mukena batik ringan dengan pouch ringkas yang mudah dibawa bepergian, dilengkapi sentuhan motif Kawung.',
    sizes: ['All Size'],
    variants: ['Krem Mori', 'Navy'],
    featured: true,
    badge: 'best-seller',
    createdAt: '2026-10-28',
  },
  {
    id: 'p9',
    slug: 'mukena-batik-sekar-jagad',
    name: 'Mukena Batik Sekar Jagad',
    category: 'mukena',
    price: 245000,
    images: [
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&q=80',
    ],
    description:
      'Mukena dengan aksen motif Sekar Jagad yang halus dan adem, nyaman untuk ibadah di rumah maupun masjid.',
    sizes: ['All Size'],
    variants: ['Putih Tulang', 'Soga'],
    featured: false,
    badge: 'new',
    createdAt: '2026-11-22',
  },
  {
    id: 'p10',
    slug: 'daster-batik-lurik-harian',
    name: 'Daster Batik Lurik Harian',
    category: 'daster',
    price: 89000,
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    ],
    description:
      'Daster kombinasi batik dan lurik vertikal dengan potongan simpel yang adem untuk aktivitas di rumah.',
    sizes: ['M', 'L', 'XL'],
    variants: ['Arang', 'Cokelat'],
    featured: false,
    createdAt: '2026-09-05',
  },
  {
    id: 'p11',
    slug: 'mukena-batik-sidomukti-eksklusif',
    name: 'Mukena Batik Sidomukti Gift Set',
    category: 'mukena',
    price: 365000,
    images: [
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&q=80',
    ],
    description:
      'Mukena motif Sidomukti dalam kemasan kotak rapi, cocok sebagai hadiah pernikahan, wisuda, atau hari raya.',
    sizes: ['All Size'],
    variants: ['Krem Emas'],
    featured: false,
    createdAt: '2026-10-05',
  },
]

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price)
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export const categoryMeta: Record<
  ProductCategory,
  { label: string; description: string; ctaLabel: string; image: string }
> = {
  daster: {
    label: 'Daster',
    description: 'Nyaman untuk aktivitas sehari-hari.',
    ctaLabel: 'Lihat Daster',
    image:
      'https://images.unsplash.com/photo-1610189000182-aeff33d2b6f5?w=800&q=80',
  },
  gamis: {
    label: 'Gamis',
    description: 'Anggun untuk berbagai momen.',
    ctaLabel: 'Lihat Gamis',
    image:
      'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800&q=80',
  },
  mukena: {
    label: 'Mukena',
    description: 'Sentuhan batik untuk ibadah.',
    ctaLabel: 'Lihat Mukena',
    image:
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80',
  },
}
