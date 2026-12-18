import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Compass,
  Instagram,
  MapPin,
  MessageCircle,
  Ticket,
  CheckCircle2,
  Users,
} from 'lucide-react'
import { siteConfig } from '../config/site'
import { eventsData } from '../data/events'
import { experiencesData } from '../data/experiences'
import { galleryData } from '../data/gallery'
import { faqData } from '../data/faq'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { BookNowButton } from '../components/BookNowButton'
import { EventCard } from '../components/EventCard'
import { FAQAccordion } from '../components/FAQAccordion'
import { Lightbox } from '../components/Lightbox'

const howItWorksSteps = [
  {
    step: '01',
    title: 'Discover an experience.',
    description:
      'Browse upcoming social mixers, DJ nights, open mics, and curated community gatherings.',
    icon: Compass,
  },
  {
    step: '02',
    title: 'Choose your event and book your spot.',
    description:
      'Select the gathering that matches your vibe and reserve your pass seamlessly via KonfHub once live.',
    icon: Ticket,
  },
  {
    step: '03',
    title: 'Receive your event confirmation.',
    description:
      'Get your entry details, venue timings, and everything you need ahead of the evening.',
    icon: CheckCircle2,
  },
  {
    step: '04',
    title: 'Show up, connect, and enjoy.',
    description:
      'Arrive solo or with friends. Our hosts and atmosphere take care of the rest.',
    icon: Users,
  },
]

export function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const featuredEvent =
    eventsData.find((e) => e.featured) ?? eventsData[0]
  const upcomingEvents = eventsData
  const previewGallery = galleryData.slice(0, 6)
  const { contact } = siteConfig

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + previewGallery.length) % previewGallery.length,
    )
  }

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % previewGallery.length,
    )
  }

  return (
    <>
      <PageMeta
        title="Where Strangers Become Stories"
        description="FusionXClub is a youthful, community-driven event management brand curating social gatherings, DJ nights, open mics, interactive games, and unforgettable experiences."
      />

      {/* A. HERO SECTION */}
      <section className="relative flex min-h-[88vh] sm:min-h-[94vh] items-end pb-14 pt-24 sm:items-center sm:pb-20 sm:pt-28 overflow-hidden bg-obsidian">
        <div className="absolute inset-0">
          <img
            src="/images/hero/hero-gathering.webp"
            alt="Young Indian adults smiling and connecting at a warm evening rooftop gathering"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/65 to-obsidian/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/55" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-5 sm:space-y-7">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-amber">
              Social Experiences &bull; Music &bull; Community
            </p>

            <motion.h1
              initial={{ opacity: 1, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="font-display text-[2.1rem] sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-ivory leading-[1.04]"
            >
              Where Strangers
              <br />
              <span className="font-serif italic font-normal text-amber">
                Become Stories.
              </span>
            </motion.h1>

            <p className="max-w-lg text-sm sm:text-lg leading-relaxed text-ivory/85">
              {siteConfig.heroSubheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 rounded-full bg-flame px-6 py-3 sm:px-7 sm:py-3.5 text-sm font-semibold text-obsidian transition-colors duration-200 hover:bg-amber"
              >
                <span>Explore Events</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-obsidian/55 backdrop-blur-sm px-6 py-3 sm:px-7 sm:py-3.5 text-sm font-semibold text-ivory transition-colors duration-200 hover:border-amber/70 hover:bg-charcoal"
              >
                <span>Discover FusionXClub</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* B. FEATURED EVENT */}
      {featuredEvent && (
        <section className="relative py-16 sm:py-24 bg-obsidian overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                kicker="Spotlight Concept"
                title="Featured"
                accent="Experience"
              />
              <p className="text-xs uppercase tracking-widest text-muted">
                Illustrative Preview &bull; Dates TBA
              </p>
            </div>

            <div className="group overflow-hidden rounded-2xl border border-white/10 bg-charcoal">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Artwork */}
                <div className="relative lg:col-span-7 min-h-[260px] sm:min-h-[400px] overflow-hidden">
                  <img
                    src={featuredEvent.coverImage}
                    alt={`${featuredEvent.title} — ${featuredEvent.category}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-charcoal/20 lg:to-charcoal" />
                  <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                    <span className="rounded-md bg-obsidian/80 backdrop-blur-sm border border-white/15 px-3 py-1 text-xs font-medium uppercase tracking-wider text-ivory/90">
                      {featuredEvent.category}
                    </span>
                    {featuredEvent.isDemoConcept && (
                      <span className="rounded-md bg-amber px-3 py-1 text-xs font-bold uppercase tracking-wider text-obsidian">
                        Concept
                      </span>
                    )}
                  </div>
                </div>

                {/* Editorial Details */}
                <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-10">
                  <div className="space-y-5">
                    <div>
                      <h3 className="font-display text-3xl sm:text-4xl font-bold text-ivory">
                        {featuredEvent.title}
                      </h3>
                      <p className="mt-2 font-serif italic text-base sm:text-lg text-amber/90">
                        {featuredEvent.tagline}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base leading-relaxed text-muted">
                      {featuredEvent.description}
                    </p>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-white/10 py-5 text-sm">
                      <div className="flex items-start gap-2.5">
                        <Calendar className="h-4 w-4 text-amber shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <dt className="text-[11px] uppercase tracking-wider text-muted">Date</dt>
                          <dd className="font-medium text-ivory">{featuredEvent.date}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Clock className="h-4 w-4 text-amber shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <dt className="text-[11px] uppercase tracking-wider text-muted">Time</dt>
                          <dd className="font-medium text-ivory">
                            {featuredEvent.startTime}
                            {featuredEvent.endTime ? ` – ${featuredEvent.endTime}` : ''}
                          </dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5 sm:col-span-2">
                        <MapPin className="h-4 w-4 text-amber shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <dt className="text-[11px] uppercase tracking-wider text-muted">Venue</dt>
                          <dd className="font-medium text-ivory">{featuredEvent.venue}</dd>
                        </div>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/events/${featuredEvent.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-2.5 text-sm font-semibold text-obsidian transition-colors hover:bg-amber"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <BookNowButton bookingUrl={featuredEvent.bookingUrl} size="md" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* C. UPCOMING EVENTS */}
      <section className="py-16 sm:py-24 bg-charcoal/35 border-y border-white/5 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              kicker="On The Horizon"
              title="Upcoming"
              accent="Concepts"
              subtitle="Signature formats we are curating. Official dates and KonfHub booking links will be announced soon."
            />
            <Link
              to="/events"
              className="inline-flex items-center gap-2 self-start sm:self-auto text-sm font-semibold text-amber transition-colors hover:text-ivory"
            >
              <span>View All Events</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((evt) => (
              <EventCard key={evt.id} event={evt} />
            ))}
          </div>
        </div>
      </section>

      {/* D. EXPERIENCES SECTION (Editorial Alternating Layouts) */}
      <section className="py-16 sm:py-24 bg-obsidian overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              kicker="What We Curate"
              title="Six Ways to"
              accent="Connect"
              subtitle="Every gathering is built around a distinct mood—from unhurried conversations to late-night music."
            />
            <Link
              to="/experiences"
              className="inline-flex items-center gap-2 self-start sm:self-auto text-sm font-semibold text-amber transition-colors hover:text-ivory"
            >
              <span>Explore All Experiences</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-8 sm:space-y-12">
            {experiencesData.map((exp, idx) => {
              const isReversed = idx % 2 === 1
              return (
                <div
                  key={exp.id}
                  className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12 rounded-2xl border border-white/10 bg-charcoal/40 p-5 sm:p-8"
                >
                  <div
                    className={`lg:col-span-6 overflow-hidden rounded-xl ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={exp.image}
                        alt={exp.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-3.5 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber/90">
                      {exp.kicker}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ivory">
                      {exp.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-muted">
                      {exp.description}
                    </p>
                    <p className="font-serif italic text-sm text-ivory/80">
                      {exp.atmosphere}
                    </p>
                    <p className="pt-1 text-xs text-muted">
                      {exp.highlights.join('  •  ')}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* E. ABOUT FUSIONXCLUB */}
      <section className="py-16 sm:py-24 bg-charcoal/35 border-y border-white/5 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                kicker="Our Philosophy"
                title="Built for"
                accent="Real Moments"
              />
              <p className="text-base sm:text-lg leading-relaxed text-ivory/90">
                {siteConfig.aboutSummary}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-muted">
                Social life shouldn&apos;t be limited to awkward networking mixers
                or loud, impersonal venues. FusionXClub bridges that gap with
                warm hospitality and spaces where solo attendees feel welcome.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-2.5 text-sm font-semibold text-ivory transition-colors hover:border-amber hover:text-amber"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/10">
                <img
                  src="/images/experiences/about-community.webp"
                  alt="Warm welcoming gathering of young Indian adults connecting and smiling"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <span className="font-serif italic text-sm sm:text-base text-amber">
                    &ldquo;{siteConfig.tagline}&rdquo;
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. HOW IT WORKS */}
      <section className="py-16 sm:py-24 bg-obsidian overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Simple & Seamless"
            title="How It"
            accent="Works"
            subtitle="From discovering an evening that speaks to you to walking through the door."
            align="center"
            className="mb-12"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorksSteps.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.step}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-charcoal/70 p-6 transition-colors duration-200 hover:border-white/25"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-amber">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-2xl font-bold text-white/15">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-ivory">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* G. GALLERY PREVIEW */}
      <section className="py-16 sm:py-24 bg-charcoal/35 border-y border-white/5 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              kicker="Visual Moodboard"
              title="Moments Worth"
              accent="Remembering."
              subtitle="Illustrative concept photography capturing the warmth, music, and energy of a FusionXClub evening."
            />
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 self-start sm:self-auto text-sm font-semibold text-amber transition-colors hover:text-ivory"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 space-y-4">
            {previewGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl border border-white/10 bg-surface text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-flame"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-4">
                  <span className="text-xs font-medium text-ivory">
                    {item.caption}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <Lightbox
          items={previewGallery}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </section>

      {/* H. COMMUNITY CTA */}
      <section className="relative py-20 sm:py-28 bg-obsidian overflow-hidden">
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8 space-y-6">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber/90">
            Join The Circle
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ivory sm:text-5xl">
            Your next great story{' '}
            <span className="font-serif italic font-normal text-amber">
              starts here.
            </span>
          </h2>
          <p className="mx-auto max-w-xl text-sm sm:text-base text-muted leading-relaxed">
            Whether you are new to the city, looking to expand your circle, or
            craving an unforgettable night out—there is a seat for you at
            FusionXClub.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 rounded-full bg-flame px-6 py-3 sm:px-7 sm:py-3.5 text-sm font-semibold text-obsidian transition-colors hover:bg-amber"
            >
              <span>Explore Events</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-charcoal px-6 py-3 sm:px-7 sm:py-3.5 text-sm font-semibold text-ivory transition-colors hover:border-amber/60"
            >
              <span>Join Our Community</span>
            </Link>

            {contact.instagramUrl && (
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FusionXClub on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-charcoal text-ivory transition-colors hover:border-flame hover:text-amber"
              >
                <Instagram className="h-5 w-5" />
              </a>
            )}
            {contact.whatsappNumber && (
              <a
                href={`https://wa.me/${contact.whatsappNumber.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FusionXClub on WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-charcoal text-ivory transition-colors hover:border-flame hover:text-amber"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* I. FAQ SECTION */}
      <section className="py-16 sm:py-24 bg-charcoal/35 border-t border-white/5 overflow-hidden">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Good To Know"
            title="Frequently Asked"
            accent="Questions"
            align="center"
            className="mb-10"
          />
          <FAQAccordion items={faqData} />
        </div>
      </section>
    </>
  )
}
