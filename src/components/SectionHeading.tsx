interface SectionHeadingProps {
  kicker?: string
  title: string
  accent?: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  kicker,
  title,
  accent,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex flex-col gap-3 max-w-2xl ${alignClasses} ${className}`}>
      {kicker && (
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber/90">
          {kicker}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-ivory sm:text-4xl lg:text-[2.75rem] leading-[1.1]">
        {title}{' '}
        {accent && (
          <span className="font-serif italic font-normal text-ivory/90">
            {accent}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base leading-relaxed text-muted">
          {subtitle}
        </p>
      )}
    </div>
  )
}
