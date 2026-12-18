import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  MapPin,
  Sparkles,
  Ticket,
} from 'lucide-react'
import { eventsData } from '../data/events'
import { siteConfig } from '../config/site'
import { PageMeta } from '../components/PageMeta'
import { BookNowButton } from '../components/BookNowButton'
import { FAQAccordion } from '../components/FAQAccordion'

export function EventDetailsPage() {
  const { slug } = useParams<{ slug: string }>()
  const event = eventsData.find((e) => e.slug === slug)

  if (!event) {
    return (
      <section className="flex min-h-[75vh] flex-col items-center justify-center px-4 pt-28 text-center">
        <PageMeta title="Event Not Found" />
        <h1 className="font-display text-4xl font-bold text-ivory">
          Event Not Found
        </h1>
        <p className="mt-3 max-w-md text-muted">
          The event you are looking for may have moved or is not yet published.
        </p>
        <Link
          to="/events"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-flame-gradient px-6 py-3 text-sm font-semibold text-obsidian"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Events</span>
        </Link>
      </section>
    )
  }

  return (
    <>
      <PageMeta title={event.title} description={event.tagline} />

      {/* Cover Hero */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 bg-obsidian overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={event.coverImage}
            alt={event.title}
            className="h-full w-full object-cover opacity-35 blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/60" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-amber mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Events</span>
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Poster */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-charcoal shadow-2xl">
                <img
                  src={event.posterImage}
                  alt={`${event.title} poster artwork`}
                  className="aspect-[3/4] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent" />
                <div className="absolute inset-x-6 bottom-6 space-y-1">
                  <span className="inline-block rounded-full bg-flame px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-obsidian">
                    {event.category}
                  </span>
                  <h2 className="font-display text-2xl font-bold text-ivory">
                    {event.title}
                  </h2>
                  <p className="text-xs text-ivory/80">{event.date}</p>
                </div>
              </div>
            </div>

            {/* Event Details */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-white/15 bg-charcoal px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber">
                    {event.category}
                  </span>
                  {event.isDemoConcept && (
                    <span className="rounded-full border border-flame/40 bg-flame/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-flame">
                      Illustrative Concept Preview
                    </span>
                  )}
                </div>

                <h1 className="font-display text-4xl sm:text-5xl font-bold text-ivory">
                  {event.title}
                </h1>
                <p className="font-serif italic text-xl text-amber">
                  {event.tagline}
                </p>
                <p className="text-base leading-relaxed text-muted">
                  {event.description}
                </p>
              </div>

              {/* Key Info Card */}
              <div className="rounded-3xl border border-white/10 bg-charcoal/90 p-6 sm:p-8 space-y-6">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-flame shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted">Date</dt>
                      <dd className="mt-0.5 font-semibold text-ivory">{event.date}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-flame shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted">Time</dt>
                      <dd className="mt-0.5 font-semibold text-ivory">
                        {event.startTime}
                        {event.endTime ? ` – ${event.endTime}` : ''}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-flame shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted">Venue</dt>
                      <dd className="mt-0.5 font-semibold text-ivory">{event.venue}</dd>
                      {event.mapUrl && (
                        <a
                          href={event.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-xs text-amber hover:underline"
                        >
                          <span>Open in Maps</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Ticket className="h-5 w-5 text-flame shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted">Passes</dt>
                      <dd className="mt-0.5 font-semibold text-ivory">
                        {event.startingPrice ?? 'Pricing Announced Soon'}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <p className="text-xs text-muted max-w-sm">
                    {siteConfig.booking.comingSoonHelper}
                  </p>
                  <BookNowButton bookingUrl={event.bookingUrl} size="lg" />
                </div>
              </div>

              {/* Highlights & Activities */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="rounded-3xl border border-white/10 bg-charcoal/60 p-6 space-y-4">
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ivory">
                    <Sparkles className="h-4 w-4 text-flame" />
                    <span>Event Highlights</span>
                  </h3>
                  <ul className="space-y-2.5 text-sm text-muted">
                    {event.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-amber shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-white/10 bg-charcoal/60 p-6 space-y-4">
                  <h3 className="font-display text-lg font-bold text-ivory">
                    Planned Flow &amp; Activities
                  </h3>
                  <ol className="space-y-2.5 text-sm text-muted">
                    {event.activities.map((act, i) => (
                      <li key={act} className="flex items-start gap-3">
                        <span className="font-display text-xs font-bold text-amber mt-0.5">
                          0{i + 1}
                        </span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Event FAQs */}
              {event.faqs.length > 0 && (
                <div className="space-y-4 pt-2">
                  <h3 className="font-display text-2xl font-bold text-ivory">
                    Event FAQs
                  </h3>
                  <FAQAccordion items={event.faqs} />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Mobile Booking CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-obsidian/95 backdrop-blur-md p-3.5 lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold text-ivory">
              {event.title}
            </p>
            <p className="truncate text-xs text-muted">
              {event.startingPrice ?? event.date}
            </p>
          </div>
          <BookNowButton bookingUrl={event.bookingUrl} size="sm" />
        </div>
      </div>
    </>
  )
}
