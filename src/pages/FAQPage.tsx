import { Link } from 'react-router-dom'
import { faqData } from '../data/faq'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { FAQAccordion } from '../components/FAQAccordion'

export function FAQPage() {
  return (
    <>
      <PageMeta
        title="FAQ"
        description="Answers to common questions about FusionXClub events, solo attendance, and upcoming KonfHub bookings."
      />

      <section className="pt-32 pb-24 sm:pt-40 sm:pb-32 bg-obsidian bg-obsidian-radial">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            kicker="Help & Info"
            title="Frequently Asked"
            accent="Questions"
            subtitle="Everything you need to know before attending your first FusionXClub experience."
            align="center"
          />

          <FAQAccordion items={faqData} />

          <div className="text-center pt-4">
            <p className="text-sm text-muted">
              Still have a question?{' '}
              <Link to="/contact" className="text-amber hover:underline">
                Visit our Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
