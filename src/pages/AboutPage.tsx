import { Link } from 'react-router-dom'
import { ArrowRight, Flame, HeartHandshake, Music, Sparkles } from 'lucide-react'
import { siteConfig } from '../config/site'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'

const pillars = [
  {
    title: 'Warm Hospitality',
    description:
      'Whether you arrive with a group or walk in completely solo, our hosts make sure you feel welcomed from the very first minute.',
    icon: HeartHandshake,
  },
  {
    title: 'Curated Atmosphere',
    description:
      'We obsess over lighting, music pacing, seating, and venue energy so every evening feels intentional rather than chaotic.',
    icon: Sparkles,
  },
  {
    title: 'Music & Rhythm',
    description:
      'From acoustic open mics to late-night DJ sets, sound is the heartbeat that brings strangers into the same groove.',
    icon: Music,
  },
  {
    title: 'Community First',
    description:
      'Like the phoenix in our emblem, FusionXClub is about energy, reinvention, and turning ordinary weekends into lasting stories.',
    icon: Flame,
  },
]

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us"
        description="Learn about FusionXClub—our story, philosophy, and mission to create spaces where strangers become stories."
      />

      <section className="pt-32 pb-16 sm:pt-40 sm:pb-24 bg-obsidian bg-obsidian-radial">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                kicker="About FusionXClub"
                title="Where Strangers"
                accent="Become Stories."
              />
              <p className="text-lg leading-relaxed text-ivory/90">
                {siteConfig.aboutSummary}
              </p>
              <p className="text-base leading-relaxed text-muted">
                Too often, going out means either noisy, impersonal venues where
                nobody talks to anyone outside their group, or stiff networking
                events that feel like work. FusionXClub exists to create a third
                space—energetic, aesthetic, and genuinely human.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 rounded-full bg-flame-gradient px-6 py-3 text-sm font-semibold text-obsidian shadow-glow-sm hover:brightness-110 transition-all"
                >
                  <span>Explore Events</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/experiences"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-charcoal px-6 py-3 text-sm font-semibold text-ivory hover:border-amber/60 transition-colors"
                >
                  <span>View Experiences</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-charcoal shadow-2xl">
                <img
                  src="/images/experiences/about-community.webp"
                  alt="Warm FusionXClub community gathering"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-charcoal/40 border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="What Guides Us"
            title="Our Core"
            accent="Pillars"
            align="center"
            className="mb-14"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => {
              const Icon = p.icon
              return (
                <div
                  key={p.title}
                  className="rounded-3xl border border-white/10 bg-charcoal/90 p-7 space-y-4"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-flame/15 text-flame">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-ivory">
                    {p.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {p.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
