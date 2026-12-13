import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ChevronRight, Info } from 'lucide-react'
import { formatPrice } from '@/data/products'
import { getBadgeClassName } from '@/data/masterData'
import { useCms } from '@/context/CmsContext'
import ProductCard from '@/components/ProductCard'
import ShopeeButton from '@/components/ShopeeButton'

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { data } = useCms()
  const product = slug ? data.products.find((p) => p.slug === slug) : undefined

  const [mainImage, setMainImage] = useState(0)

  useEffect(() => {
    if (product) {
      document.title = `${product.name} | ${data.site.name}`
      window.scrollTo({ top: 0, behavior: 'instant' })
      setMainImage(0)
    } else {
      document.title = `Produk Tidak Ditemukan | ${data.site.name}`
    }
  }, [product, data.site.name])

  // Inject JSON-LD Product structured data
  useEffect(() => {
    if (!product) return
    const scriptId = 'bb-product-jsonld'
    let script = document.getElementById(scriptId) as HTMLScriptElement | null
    if (!script) {
      script = document.createElement('script')
      script.id = scriptId
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      image: product.images,
      description: product.description,
      brand: {
        '@type': 'Brand',
        name: data.site.name,
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'IDR',
        price: product.price,
        url: product.shopeeUrl || data.site.shopee,
        availability: 'https://schema.org/InStock',
      },
    })
    return () => {
      script?.remove()
    }
  }, [product, data.site.name, data.site.shopee])

  if (!product) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center px-4">
          <p className="font-serif text-6xl text-navy-300 mb-4">404</p>
          <h1 className="font-serif text-2xl text-navy-900 mb-2">Produk Tidak Ditemukan</h1>
          <p className="font-sans text-ink-muted mb-6">
            Maaf, produk yang Anda cari tidak tersedia.
          </p>
          <Link to="/shop" className="btn-primary">
            Kembali ke Koleksi
          </Link>
        </div>
      </div>
    )
  }

  const related = data.products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const badgeObj = product.badge
    ? data.masterData.badges.find((b) => b.id === product.badge)
    : undefined
  const categoryObj = data.masterData.categories.find((c) => c.id === product.category)

  return (
    <div className="section-padding">
      <div className="section-container">
        {/* Breadcrumb */}
        <nav
          className="flex items-center gap-1.5 font-sans text-xs text-ink-muted mb-8"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="hover:text-navy-800">
            Home
          </Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-navy-800">
            Koleksi
          </Link>
          <ChevronRight size={12} />
          <Link to={`/shop/${product.category}`} className="hover:text-navy-800 capitalize">
            {categoryObj?.label ?? product.category}
          </Link>
          <ChevronRight size={12} />
          <span className="text-navy-900 font-medium truncate max-w-[200px]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {/* Gallery */}
          <div className="space-y-3">
            <div className="aspect-[4/5] bg-cream-100 rounded-2xl overflow-hidden border border-cream-200">
              <img
                src={product.images[mainImage] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2.5">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setMainImage(i)}
                    className={`w-16 h-20 overflow-hidden rounded-xl border-2 transition-colors ${
                      mainImage === i
                        ? 'border-navy-800'
                        : 'border-cream-200 opacity-65 hover:opacity-100'
                    }`}
                    aria-label={`Gambar ${i + 1}`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-soga-500">
                {categoryObj?.label ?? product.category}
              </span>
              {badgeObj && (
                <span className={getBadgeClassName(badgeObj.tone)}>
                  {badgeObj.label}
                </span>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl text-navy-900 mb-3">
              {product.name}
            </h1>
            <p className="font-serif text-2xl font-bold text-navy-800 mb-6">
              {formatPrice(product.price)}
            </p>

            <p className="font-sans text-base text-ink-muted leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Informational sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-5">
                <p className="font-sans text-sm font-semibold text-navy-900 mb-2">
                  Pilihan Ukuran (Informasi)
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <span
                      key={size}
                      className="font-sans text-xs font-medium px-3.5 py-1.5 rounded-full border border-cream-200 bg-white text-navy-900"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Informational variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="mb-6">
                <p className="font-sans text-sm font-semibold text-navy-900 mb-2">
                  Varian Motif / Warna
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <span
                      key={variant}
                      className="font-sans text-xs font-medium px-3.5 py-1.5 rounded-full border border-cream-200 bg-cream-100 text-navy-800"
                    >
                      {variant}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Availability note */}
            <div className="flex items-center gap-2 rounded-xl bg-navy-50 border border-navy-100 px-4 py-3 mb-6">
              <Info size={16} className="text-navy-700 flex-shrink-0" />
              <span className="font-sans text-sm font-medium text-navy-800">
                Stok dan checkout di Shopee
              </span>
            </div>

            {/* Single Primary CTA */}
            <ShopeeButton
              shopeeUrl={product.shopeeUrl}
              productId={product.id}
              placement="product_detail"
              label="Beli di Shopee"
              className="w-full sm:w-auto"
            />

            <p className="font-sans text-xs text-ink-muted mt-4">
              Harga dan stok final mengikuti halaman Shopee.
            </p>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-20 pt-12 border-t border-cream-200">
            <h2 className="font-serif text-2xl sm:text-3xl text-navy-900 mb-6">
              Produk Terkait
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} placement="related_products" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
