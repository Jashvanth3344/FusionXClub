import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryItem } from '../types'

interface LightboxProps {
  items: GalleryItem[]
  activeIndex: number | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined
  const activeItem = isOpen ? items[activeIndex] : null

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose, onPrev, onNext])

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/95 backdrop-blur-xl p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          onClick={onClose}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 sm:right-8 sm:top-8 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-charcoal/90 text-ivory transition-colors hover:border-flame hover:text-amber"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Prev Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onPrev()
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-charcoal/90 text-ivory transition-colors hover:border-flame hover:text-amber"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onNext()
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-charcoal/90 text-ivory transition-colors hover:border-flame hover:text-amber"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Image Container */}
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] max-w-5xl flex-col items-center gap-4"
          >
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="max-h-[75vh] w-auto rounded-2xl object-contain shadow-2xl border border-white/10"
            />
            <div className="flex flex-col items-center gap-1 text-center px-4">
              <p className="text-sm sm:text-base font-medium text-ivory">
                {activeItem.caption}
              </p>
              <p className="text-xs text-muted">
                {activeIndex + 1} / {items.length} &bull; {activeItem.category}
                {activeItem.isIllustrative ? ' • Illustrative Concept Mood' : ''}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
