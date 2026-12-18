import { Link } from 'react-router-dom'
import { Instagram, Mail, MapPin, MessageCircle } from 'lucide-react'
import { siteConfig } from '../config/site'
import { eventsData } from '../data/events'
import { BrandLogo } from './BrandLogo'

export function Footer() {
  const { contact } = siteConfig
  const hasAnyContact = Boolean(
    contact.email ||
      contact.whatsappNumber ||
      contact.location ||
      contact.instagramUrl,
  )

  return (
    <footer className="border-t border-white/10 bg-charcoal/70 text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="lg" />
            <p className="text-sm leading-relaxed text-muted max-w-sm">
              {siteConfig.aboutSummary}
            </p>
            <p className="font-serif italic text-amber text-base">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-ivory/90">
              Navigate
            </h3>
            <ul className="space-y-2.5 text-sm text-muted">
              {siteConfig.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="transition-colors hover:text-amber"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/faq" className="transition-colors hover:text-amber">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Events Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-ivory/90">
              Featured Concepts
            </h3>
            <ul className="space-y-2.5 text-sm text-muted">
              {eventsData.map((evt) => (
                <li key={evt.id}>
                  <Link
                    to={`/events/${evt.slug}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-amber"
                  >
                    <span>{evt.title}</span>
                    <span className="rounded-full border border-white/10 bg-surface px-2 py-0.5 text-[10px] uppercase tracking-wider text-amber/90">
                      Preview
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social (only rendered when configured) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-ivory/90">
              Connect
            </h3>
            {hasAnyContact ? (
              <ul className="space-y-3 text-sm text-muted">
                {contact.instagramUrl && (
                  <li>
                    <a
                      href={contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 transition-colors hover:text-amber"
                    >
                      <Instagram className="h-4 w-4 text-flame" />
                      <span>
                        {contact.instagramHandle || 'Instagram'}
                      </span>
                    </a>
                  </li>
                )}
                {contact.whatsappNumber && (
                  <li>
                    <a
                      href={`https://wa.me/${contact.whatsappNumber.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 transition-colors hover:text-amber"
                    >
                      <MessageCircle className="h-4 w-4 text-flame" />
                      <span>
                        {contact.whatsappDisplay || contact.whatsappNumber}
                      </span>
                    </a>
                  </li>
                )}
                {contact.email && (
                  <li>
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex items-center gap-2.5 transition-colors hover:text-amber"
                    >
                      <Mail className="h-4 w-4 text-flame" />
                      <span>{contact.email}</span>
                    </a>
                  </li>
                )}
                {contact.location && (
                  <li className="inline-flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-flame shrink-0 mt-0.5" />
                    <span>{contact.location}</span>
                  </li>
                )}
              </ul>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-surface/60 p-4 text-xs leading-relaxed text-muted">
                Official social channels and contact details are being finalized.
                Check back soon or visit our{' '}
                <Link to="/contact" className="text-amber underline underline-offset-4 hover:text-ivory">
                  Contact page
                </Link>{' '}
                for updates.
              </div>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-ivory">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-ivory">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
