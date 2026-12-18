import { Link } from 'react-router-dom'
import { siteConfig } from '../config/site'

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg'
  showWordmark?: boolean
  className?: string
}

export function BrandLogo({
  size = 'md',
  showWordmark = true,
  className = '',
}: BrandLogoProps) {
  const imgSize = {
    sm: 'h-8 w-auto',
    md: 'h-10 w-auto',
    lg: 'h-12 w-auto',
  }[size]

  const textSize = {
    sm: 'text-base',
    md: 'text-lg sm:text-xl',
    lg: 'text-2xl',
  }[size]

  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-flame rounded-md ${className}`}
      aria-label={`${siteConfig.brandName} Home`}
    >
      <picture>
        <source srcSet={siteConfig.logo.src} type="image/webp" />
        <img
          src={siteConfig.logo.fallbackSrc}
          alt={siteConfig.logo.alt}
          className={`${imgSize} object-contain transition-transform duration-300 group-hover:scale-105`}
        />
      </picture>
      {showWordmark && (
        <span
          className={`font-display font-bold tracking-tight text-ivory ${textSize}`}
        >
          Fusion<span className="text-gradient-flame">X</span>Club
        </span>
      )}
    </Link>
  )
}
