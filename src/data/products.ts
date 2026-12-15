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

export const products: Product[] = []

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
    image: '',
  },
  gamis: {
    label: 'Gamis',
    description: 'Anggun untuk berbagai momen.',
    ctaLabel: 'Lihat Gamis',
    image: '',
  },
  mukena: {
    label: 'Mukena',
    description: 'Sentuhan batik untuk ibadah.',
    ctaLabel: 'Lihat Mukena',
    image: '',
  },
}
