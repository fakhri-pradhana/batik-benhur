import { useState, useEffect, useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Search, SlidersHorizontal, X, RotateCcw } from 'lucide-react'
import { type ProductCategory } from '@/data/products'
import { useCms } from '@/context/CmsContext'
import ProductCard from '@/components/ProductCard'

type SortOption = 'featured' | 'newest' | 'price-low' | 'price-high'
type PriceRange = 'all' | 'under-150' | '150-300' | 'over-300'

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Unggulan' },
  { value: 'newest', label: 'Terbaru' },
  { value: 'price-low', label: 'Harga: Rendah ke Tinggi' },
  { value: 'price-high', label: 'Harga: Tinggi ke Rendah' },
]

const priceRanges: { value: PriceRange; label: string }[] = [
  { value: 'all', label: 'Semua Harga' },
  { value: 'under-150', label: 'Di bawah Rp 150.000' },
  { value: '150-300', label: 'Rp 150.000 – Rp 300.000' },
  { value: 'over-300', label: 'Di atas Rp 300.000' },
]

export default function ShopPage() {
  const { categorySlug } = useParams<{ categorySlug?: string }>()
  const navigate = useNavigate()
  const { data } = useCms()
  const products = data.products

  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<SortOption>('featured')
  const [priceRange, setPriceRange] = useState<PriceRange>('all')
  const [loading, setLoading] = useState(false)

  const activeCategory = categorySlug as ProductCategory | undefined
  const activeCatObj = activeCategory
    ? data.masterData.categories.find((c) => c.id === activeCategory)
    : undefined
  const categoryLabel = activeCatObj?.label

  useEffect(() => {
    document.title = categoryLabel
      ? `Koleksi ${categoryLabel} | ${data.site.name}`
      : `Semua Koleksi | ${data.site.name}`
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 180)
    return () => clearTimeout(timer)
  }, [categoryLabel, data.site.name])

  const filtered = useMemo(() => {
    let result = [...products]
    if (activeCategory) result = result.filter((p) => p.category === activeCategory)
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      )
    }
    if (priceRange === 'under-150') result = result.filter((p) => p.price < 150000)
    else if (priceRange === '150-300')
      result = result.filter((p) => p.price >= 150000 && p.price <= 300000)
    else if (priceRange === 'over-300') result = result.filter((p) => p.price > 300000)

    if (sort === 'newest') result.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    else if (sort === 'price-low') result.sort((a, b) => a.price - b.price)
    else if (sort === 'price-high') result.sort((a, b) => b.price - a.price)
    else result.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))

    return result
  }, [products, activeCategory, search, sort, priceRange])

  const hasActiveFilters = Boolean(search.trim() || priceRange !== 'all' || sort !== 'featured' || activeCategory)

  function resetFilters() {
    setSearch('')
    setSort('featured')
    setPriceRange('all')
    if (activeCategory) navigate('/shop')
  }

  return (
    <div className="section-padding">
      <div className="section-container">
        <div className="mb-8">
          <p className="font-sans bb-eyebrow mb-2">Koleksi Siap Pakai</p>
          <h1 className="font-serif text-[34px] sm:text-[48px] leading-[1.17] text-navy-900 mb-3">
            {categoryLabel ? `Koleksi ${categoryLabel}` : 'Semua Koleksi Batik'}
          </h1>
          <p className="font-sans text-base text-ink-muted max-w-2xl">
            {activeCatObj
              ? activeCatObj.description
              : 'Lihat detail produk kami, lalu selesaikan pembelian langsung di Shopee.'}
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-6" role="navigation" aria-label="Filter kategori">
          {[
            { label: 'Semua', to: '/shop', active: !activeCategory },
            ...data.masterData.categories.map((c) => ({
              label: c.label,
              to: `/shop/${c.id}`,
              active: activeCategory === c.id,
            })),
          ].map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className={`font-sans text-sm font-semibold min-h-[44px] inline-flex items-center px-5 rounded-full border transition-colors ${
                c.active
                  ? 'bg-navy-800 text-cream-100 border-navy-800'
                  : 'border-navy-300 text-navy-800 bg-white hover:bg-navy-50'
              }`}
            >
              {c.label}
            </Link>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6 pb-6 border-b border-cream-200">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              placeholder="Cari produk batik..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Cari produk"
              className="input-field pl-10 pr-9"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                aria-label="Hapus pencarian"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-navy-900"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <SlidersHorizontal size={15} className="text-ink-muted hidden sm:block" />
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRange)}
              aria-label="Filter rentang harga"
              className="input-field sm:w-auto"
            >
              {priceRanges.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              aria-label="Urutkan produk"
              className="input-field sm:w-auto"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <p className="font-sans text-sm text-ink-muted">
            Menampilkan <strong className="text-navy-900">{filtered.length}</strong> produk
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-navy-800 hover:text-soga-500 transition-colors"
            >
              <RotateCcw size={13} /> Reset Filter
            </button>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bb-card animate-pulse">
                <div className="aspect-[4/5] bg-cream-200/70" />
                <div className="p-4 space-y-2.5">
                  <div className="h-3 w-16 bg-cream-200 rounded" />
                  <div className="h-4 w-3/4 bg-cream-200 rounded" />
                  <div className="h-4 w-1/3 bg-cream-200 rounded" />
                  <div className="h-10 w-full bg-cream-200 rounded-full mt-3" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 bb-card max-w-md mx-auto p-8">
            <p className="font-serif text-2xl text-navy-900 mb-2">Produk tidak ditemukan</p>
            <p className="font-sans text-sm text-ink-muted mb-6">
              Coba ubah kata kunci pencarian atau filter Anda.
            </p>
            <button onClick={resetFilters} className="btn-secondary">
              Reset Filter
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  placement="shop_grid"
                />
              ))}
            </div>
            <p className="font-sans text-xs text-ink-muted text-center mt-10">
              Harga dan stok final mengikuti halaman Shopee.
            </p>
          </>
        )}
      </div>
    </div>
  )
}
