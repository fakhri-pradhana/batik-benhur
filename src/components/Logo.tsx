import { Link } from 'react-router-dom'
import { useCms } from '@/context/CmsContext'

interface LogoProps {
  className?: string
  variant?: 'on-navy' | 'on-light'
}

export default function Logo({ className = '', variant = 'on-navy' }: LogoProps) {
  const { data } = useCms()
  const isNavy = variant === 'on-navy'

  return (
    <Link
      to="/"
      aria-label={`${data.site.name} — Halaman Utama`}
      className={`flex items-center gap-2.5 group ${className}`}
    >
      <div
        className={`w-9 h-9 flex items-center justify-center rounded-md flex-shrink-0 transition-colors ${
          isNavy
            ? 'bg-gold-500 text-navy-900 group-hover:bg-gold-300'
            : 'bg-navy-800 text-gold-500 group-hover:bg-navy-700'
        }`}
      >
        <span className="font-serif font-bold text-xl leading-none">
          {data.site.name.charAt(0).toUpperCase() || 'B'}
        </span>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold text-lg leading-tight tracking-wide ${
            isNavy ? 'text-cream-100' : 'text-navy-900'
          }`}
        >
          {data.site.name}
        </span>
        <span
          className={`font-sans text-[10px] tracking-[0.16em] uppercase leading-tight ${
            isNavy ? 'text-gold-300' : 'text-ink-muted'
          }`}
        >
          Est. Indonesia
        </span>
      </div>
    </Link>
  )
}
