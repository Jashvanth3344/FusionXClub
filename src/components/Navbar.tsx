import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { siteConfig } from '../config/site'
import { BrandLogo } from './BrandLogo'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-obsidian/92 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40'
          : 'bg-gradient-to-b from-obsidian/80 via-obsidian/35 to-transparent border-b border-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary Navigation"
      >
        <BrandLogo size="md" />

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {siteConfig.navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative text-sm font-medium transition-colors duration-200 py-1 ${
                  isActive
                    ? 'text-ivory'
                    : 'text-muted hover:text-ivory'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-flame-gradient"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 rounded-full bg-flame-gradient px-5 py-2.5 text-sm font-semibold text-obsidian shadow-glow-sm transition-all duration-300 hover:shadow-glow hover:brightness-110"
          >
            <span>Explore Events</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-charcoal/80 text-ivory transition-colors hover:border-flame/60"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 z-40 bg-obsidian/98 backdrop-blur-xl border-t border-white/10 overflow-y-auto"
          >
            <div className="flex min-h-full flex-col justify-between px-6 py-8">
              <div className="flex flex-col gap-2">
                {siteConfig.navigation.map((item, idx) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-2xl font-semibold transition-colors ${
                        isActive
                          ? 'bg-surface text-ivory border border-flame/30'
                          : 'text-ivory/80 hover:bg-charcoal hover:text-ivory'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-sans font-medium text-muted">
                      0{idx + 1}
                    </span>
                  </NavLink>
                ))}
              </div>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                <p className="text-sm text-muted">
                  {siteConfig.tagline}
                </p>
                <Link
                  to="/events"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-flame-gradient px-6 py-3.5 text-base font-semibold text-obsidian shadow-glow-sm"
                >
                  <span>Explore Events</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
