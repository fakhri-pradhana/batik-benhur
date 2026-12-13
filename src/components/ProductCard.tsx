import { Link } from 'react-router-dom'
import { type Product, formatPrice } from '@/data/products'
import { getBadgeClassName } from '@/data/masterData'
import { useCms } from '@/context/CmsContext'
import ShopeeButton from '@/components/ShopeeButton'

interface ProductCardProps {
  product: Product
  placement?: string
}

export default function ProductCard({ product, placement = 'product_card' }: ProductCardProps) {
  const { data } = useCms()
  const badgeObj = product.badge
    ? data.masterData.badges.find((b) => b.id === product.badge)
    : undefined
  const categoryObj = data.masterData.categories.find((c) => c.id === product.category)

  const sizesSummary =
    product.sizes && product.sizes.length > 0
      ? product.sizes.length === 1
        ? product.sizes[0]
        : `${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}`
      : null

  const variantsSummary =
    product.variants && product.variants.length > 0
      ? `${product.variants.length} varian`
      : null

  const metaSummary = [sizesSummary ? `Ukuran ${sizesSummary}` : null, variantsSummary]
    .filter(Boolean)
    .join(' · ')

  return (
    <article className="group bb-card flex flex-col">
      <Link
        to={`/product/${product.slug}`}
        className="block"
        aria-label={`Lihat detail ${product.name}`}
      >
        {/* 4:5 Image */}
        <div className="relative overflow-hidden aspect-[4/5] bg-cream-100">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {badgeObj && (
            <div className="absolute top-3 left-3">
              <span className={getBadgeClassName(badgeObj.tone)}>{badgeObj.label}</span>
            </div>
          )}
        </div>
      </Link>

      {/* Info & CTAs */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <p className="font-sans text-xs font-bold text-soga-500 uppercase tracking-[0.12em] mb-1">
          {categoryObj?.label ?? product.category}
        </p>
        <Link to={`/product/${product.slug}`} className="block mb-1.5">
          <h3 className="font-serif text-lg text-navy-900 leading-snug line-clamp-2 group-hover:text-navy-700 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="font-serif text-lg font-bold text-navy-800 mb-2">
          {formatPrice(product.price)}
        </p>

        {metaSummary && (
          <p className="font-sans text-xs text-ink-muted mb-4">{metaSummary}</p>
        )}

        <div className="mt-auto space-y-2 pt-2 border-t border-cream-200/70">
          <ShopeeButton
            shopeeUrl={product.shopeeUrl}
            productId={product.id}
            placement={placement}
            label="Beli di Shopee"
            size="sm"
            className="w-full"
          />
          <Link
            to={`/product/${product.slug}`}
            className="block text-center font-sans text-xs font-semibold text-navy-800 hover:text-soga-500 py-1.5 transition-colors"
          >
            Lihat detail →
          </Link>
        </div>
      </div>
    </article>
  )
}
