import { useMemo, useState } from 'react'
import { galleryData } from '../data/gallery'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { Lightbox } from '../components/Lightbox'

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const categories = useMemo(() => {
    const unique = Array.from(new Set(galleryData.map((g) => g.category)))
    return ['All', ...unique]
  }, [])

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return galleryData
    return galleryData.filter((g) => g.category === selectedCategory)
  }, [selectedCategory])

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
    )
  }

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length,
    )
  }

  return (
    <>
      <PageMeta
        title="Gallery"
        description="Moments Worth Remembering — Explore the visual atmosphere and energy of FusionXClub gatherings."
      />

      <section className="pt-32 pb-12 sm:pt-40 sm:pb-16 bg-obsidian bg-obsidian-radial">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Visual Archive"
            title="Moments Worth"
            accent="Remembering."
            subtitle="Illustrative concept photography showcasing the lighting, warmth, music, and social energy behind FusionXClub."
          />

          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat)
                    setLightboxIndex(null)
                  }}
                  className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? 'bg-flame-gradient text-obsidian shadow-glow-sm'
                      : 'border border-white/15 bg-charcoal text-muted hover:border-white/30 hover:text-ivory'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32 bg-obsidian">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 space-y-5">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-charcoal text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-flame"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-5">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-amber">
                    {item.category}
                  </span>
                  <p className="mt-1 text-sm font-medium text-ivory">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <p className="mt-12 text-center text-xs text-muted">
            Note: Images displayed above are illustrative visual concepts representing the FusionXClub experience prior to our inaugural public gallery.
          </p>
        </div>

        <Lightbox
          items={filteredItems}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </section>
    </>
  )
}
