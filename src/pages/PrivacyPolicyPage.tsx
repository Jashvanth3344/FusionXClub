import { siteConfig } from '../config/site'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'

export function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description={`Privacy Policy for ${siteConfig.brandName}.`}
      />

      <section className="pt-32 pb-24 sm:pt-40 sm:pb-32 bg-obsidian">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            kicker="Legal"
            title="Privacy"
            accent="Policy"
          />

          <div className="space-y-6 text-sm sm:text-base leading-relaxed text-muted">
            <p>
              This website for <strong className="text-ivory">{siteConfig.brandName}</strong> is
              currently an informational brand showcase. We do not collect,
              store, or process personal registration data, account credentials,
              or payment information directly on this site.
            </p>
            <h2 className="font-display text-xl font-bold text-ivory pt-2">
              Third-Party Booking Platforms
            </h2>
            <p>
              When official event bookings open, ticket links will redirect to
              external ticketing partners (such as KonfHub). Any information you
              provide during ticket registration on an external platform will be
              governed by that platform&apos;s privacy policy.
            </p>
            <h2 className="font-display text-xl font-bold text-ivory pt-2">
              Updates to This Policy
            </h2>
            <p>
              This Privacy Policy will be updated with full operational details
              prior to public ticketed events.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
