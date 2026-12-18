import { useMemo, useState } from 'react'
import { eventsData } from '../data/events'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { EventCard } from '../components/EventCard'

export function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const categories = useMemo(() => {
    const unique = Array.from(new Set(eventsData.map((e) => e.category)))
    return ['All', ...unique]
  }, [])

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'All') return eventsData
    return eventsData.filter((e) => e.category === selectedCategory)
  }, [selectedCategory])

  return (
    <>
      <PageMeta
        title="Events"
        description="Explore upcoming FusionXClub social gatherings, DJ nights, open mics, and community experiences."
      />

      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20 bg-obsidian bg-obsidian-radial">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Event Calendar"
            title="Upcoming"
            accent="Experiences"
            subtitle="Explore our curated event concepts. Official dates, venues, and KonfHub booking links will appear here as each edition is announced."
          />

          {/* Category Filter Pills */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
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
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((evt) => (
              <EventCard key={evt.id} event={evt} />
            ))}
          </div>

          <div className="mt-14 rounded-3xl border border-white/10 bg-charcoal/70 p-6 sm:p-8 text-center">
            <p className="text-sm text-muted">
              <strong className="text-ivory font-semibold">Pre-Launch Notice:</strong>{' '}
              The events shown above are illustrative demonstration concepts.
              When official FusionXClub events are announced, booking buttons
              will link directly to KonfHub.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
