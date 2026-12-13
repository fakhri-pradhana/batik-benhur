import { ExternalLink, ShoppingBag } from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import { trackEvent } from '@/utils/analytics'

interface ShopeeButtonProps {
  shopeeUrl?: string
  productId?: string
  placement: string
  label?: string
  className?: string
  size?: 'sm' | 'md'
}

export default function ShopeeButton({
  shopeeUrl,
  productId = 'store',
  placement,
  label = 'Beli di Shopee',
  className = '',
  size = 'md',
}: ShopeeButtonProps) {
  const { getShopeeUrl } = useCms()
  const href = getShopeeUrl(shopeeUrl)

  const sizeClass = size === 'sm' ? 'min-h-[44px] px-5 text-sm' : 'min-h-[48px] px-7 text-base'

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('click_shopee', { placement, product_id: productId })}
      className={`btn-primary ${sizeClass} ${className}`}
    >
      <ShoppingBag size={16} aria-hidden="true" />
      <span>{label}</span>
      <ExternalLink size={14} aria-hidden="true" className="opacity-75" />
    </a>
  )
}
