import { Star } from 'lucide-react'

export default function StarRating({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rating ${rating} dari ${max}`}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? 'text-gold-600 fill-gold-500' : 'text-cream-200'}
        />
      ))}
    </div>
  )
}
