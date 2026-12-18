import { siteConfig } from '../config/site'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'

export function TermsPage() {
  return (
    <>
      <PageMeta
        title="Terms & Conditions"
        description={`Terms and Conditions for ${siteConfig.brandName}.`}
      />

      <section className="pt-32 pb-24 sm:pt-40 sm:pb-32 bg-obsidian">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            kicker="Legal"
            title="Terms &"
            accent="Conditions"
          />

          <div className="space-y-6 text-sm sm:text-base leading-relaxed text-muted">
            <p>
              Welcome to <strong className="text-ivory">{siteConfig.brandName}</strong>.
              By accessing this website, you agree to use it for lawful,
              informational purposes.
            </p>
            <h2 className="font-display text-xl font-bold text-ivory pt-2">
              Illustrative Content Notice
            </h2>
            <p>
              Event concepts, sample schedules, and visual moodboards currently
              displayed on this pre-launch site are illustrative previews and
              do not constitute confirmed event dates, pricing, or ticket
              offers.
            </p>
            <h2 className="font-display text-xl font-bold text-ivory pt-2">
              Community Conduct
            </h2>
            <p>
              All FusionXClub gatherings are built on mutual respect,
              inclusivity, and safe social interaction. Specific event-level
              entry guidelines will be published alongside each official event
              listing.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
