import { ArrowUpRight, Clock } from 'lucide-react'
import { siteConfig } from '../config/site'

interface BookNowButtonProps {
  bookingUrl?: string
  label?: string
  comingSoonLabel?: string
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  className?: string
}

/**
 * Reusable booking CTA prepared for future KonfHub integration.
 * Redirects to `bookingUrl` when configured; otherwise displays a clean Coming Soon state.
 */
export function BookNowButton({
  bookingUrl,
  label = 'Book Now',
  comingSoonLabel = siteConfig.booking.comingSoonLabel,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
}: BookNowButtonProps) {
  const hasValidUrl = Boolean(bookingUrl && bookingUrl.trim().length > 0)

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-sm sm:text-base',
  }[size]

  const widthClass = fullWidth ? 'w-full justify-center' : ''

  if (hasValidUrl) {
    const variantClasses = {
      primary:
        'bg-flame text-obsidian font-semibold hover:bg-amber',
      secondary:
        'bg-ivory text-obsidian font-semibold hover:bg-amber',
      outline:
        'border border-flame/60 text-ivory hover:bg-flame/15 hover:border-flame',
    }[variant]

    return (
      <a
        href={bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 rounded-full transition-colors duration-200 ${sizeClasses} ${variantClasses} ${widthClass} ${className}`}
      >
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </a>
    )
  }

  const disabledVariantClasses = {
    primary:
      'bg-surface border border-white/15 text-ivory/85',
    secondary:
      'bg-charcoal border border-white/10 text-muted',
    outline:
      'border border-white/15 text-muted bg-transparent',
  }[variant]

  return (
    <span
      role="status"
      aria-label={`Bookings ${comingSoonLabel}`}
      title={siteConfig.booking.comingSoonHelper}
      className={`inline-flex cursor-default select-none items-center gap-2 rounded-full font-medium ${sizeClasses} ${disabledVariantClasses} ${widthClass} ${className}`}
    >
      <Clock className="h-3.5 w-3.5 text-amber shrink-0" aria-hidden="true" />
      <span>{comingSoonLabel}</span>
    </span>
  )
}
