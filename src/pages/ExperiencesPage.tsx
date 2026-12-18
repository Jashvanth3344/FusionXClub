import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { experiencesData } from '../data/experiences'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'

export function ExperiencesPage() {
  return (
    <>
      <PageMeta
        title="Experiences"
        description="Discover FusionXClub's six curated experience pillars: Meet & Connect, Music & Nightlife, Open Mic, Games & Activities, Themed Experiences, and Community Gatherings."
      />

      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20 bg-obsidian bg-obsidian-radial">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Curated Formats"
            title="Social"
            accent="Experiences"
            subtitle="Every gathering is designed around connection, atmosphere, and shared energy—never a cookie-cutter template."
          />
        </div>
      </section>

      <section className="pb-24 sm:pb-32 bg-obsidian">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {experiencesData.map((exp, idx) => {
            const reversed = idx % 2 === 1
            return (
              <article
                key={exp.id}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 rounded-[2rem] border border-white/10 bg-charcoal/70 p-6 sm:p-10"
              >
                <div
                  className={`lg:col-span-6 overflow-hidden rounded-2xl ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <img
                    src={exp.image}
                    alt={exp.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber">
                    {exp.kicker}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-ivory">
                    {exp.title}
                  </h2>
                  <p className="text-base leading-relaxed text-muted">
                    {exp.description}
                  </p>
                  <p className="font-serif italic text-base text-ivory/85">
                    {exp.atmosphere}
                  </p>
                  <ul className="flex flex-wrap gap-2 pt-1">
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-full border border-white/10 bg-surface px-4 py-1.5 text-xs font-medium text-ivory"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      to="/events"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-amber hover:text-ivory transition-colors"
                    >
                      <span>See Related Events</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}
