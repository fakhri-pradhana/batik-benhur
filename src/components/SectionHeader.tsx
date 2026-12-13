interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = false,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={centered ? 'text-center' : ''}>
      {eyebrow && (
        <p
          className={`font-sans text-[13px] font-bold uppercase tracking-[0.14em] mb-3 ${
            light ? 'text-gold-500' : 'text-soga-500'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl leading-tight ${
          light ? 'text-cream-100' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`font-sans text-base mt-4 leading-relaxed max-w-2xl ${
            centered ? 'mx-auto' : ''
          } ${light ? 'text-cream-100/80' : 'text-ink-muted'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
