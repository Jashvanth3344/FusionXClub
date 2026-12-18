import { Link } from 'react-router-dom'
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react'
import type { FusionEvent } from '../types'
import { BookNowButton } from './BookNowButton'

interface EventCardProps {
  event: FusionEvent
}

export function EventCard({ event }: EventCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-charcoal transition-colors duration-300 hover:border-white/25">
      {/* Image Header */}
      <Link
        to={`/events/${event.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-surface"
      >
        <img
          src={event.coverImage}
          alt={`${event.title} — ${event.category}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/15 to-transparent" />

        {/* Category & Preview Label */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <span className="rounded-md bg-obsidian/80 backdrop-blur-sm border border-white/10 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-ivory/90">
            {event.category}
          </span>
          {event.isDemoConcept && (
            <span className="rounded-md bg-amber/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-obsidian">
              Concept
            </span>
          )}
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="space-y-3">
          <Link to={`/events/${event.slug}`} className="block">
            <h3 className="font-display text-2xl font-bold tracking-tight text-ivory transition-colors group-hover:text-amber">
              {event.title}
            </h3>
          </Link>
          <p className="text-sm leading-relaxed text-muted line-clamp-2">
            {event.tagline}
          </p>

          {/* Metadata */}
          <dl className="space-y-2 pt-2 text-xs text-ivory/80">
            <div className="flex items-center gap-2.5">
              <Calendar className="h-3.5 w-3.5 text-amber shrink-0" aria-hidden="true" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-3.5 w-3.5 text-amber shrink-0" aria-hidden="true" />
              <span>
                {event.startTime}
                {event.endTime ? ` – ${event.endTime}` : ''}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin className="h-3.5 w-3.5 text-amber shrink-0" aria-hidden="true" />
              <span>{event.venue}</span>
            </div>
          </dl>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          {event.startingPrice ? (
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-muted">
                Starting from
              </span>
              <span className="font-display text-lg font-bold text-ivory">
                {event.startingPrice}
              </span>
            </div>
          ) : (
            <Link
              to={`/events/${event.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ivory transition-colors hover:text-amber"
            >
              <span>View Details</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          )}

          <BookNowButton bookingUrl={event.bookingUrl} size="sm" />
        </div>
      </div>
    </article>
  )
}
