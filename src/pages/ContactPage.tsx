import { Instagram, Mail, MapPin, MessageCircle, Clock } from 'lucide-react'
import { siteConfig } from '../config/site'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'

export function ContactPage() {
  const { contact } = siteConfig
  const hasAnyContact = Boolean(
    contact.email ||
      contact.whatsappNumber ||
      contact.instagramUrl ||
      contact.location,
  )

  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Get in touch with FusionXClub for collaborations, community inquiries, and upcoming event announcements."
      />

      <section className="pt-32 pb-24 sm:pt-40 sm:pb-32 bg-obsidian bg-obsidian-radial">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            kicker="Get In Touch"
            title="Connect With"
            accent="FusionXClub"
            subtitle="Have a question about upcoming gatherings, venue partnerships, or collaborations? Reach out through our official channels."
          />

          {hasAnyContact ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {contact.instagramUrl && (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-3xl border border-white/10 bg-charcoal p-7 transition-all hover:border-flame/50"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-flame/15 text-flame">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-bold text-ivory group-hover:text-amber">
                      Instagram
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      {contact.instagramHandle || 'Follow our latest updates'}
                    </p>
                  </div>
                </a>
              )}

              {contact.whatsappNumber && (
                <a
                  href={`https://wa.me/${contact.whatsappNumber.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-3xl border border-white/10 bg-charcoal p-7 transition-all hover:border-flame/50"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-flame/15 text-flame">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-bold text-ivory group-hover:text-amber">
                      WhatsApp
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      {contact.whatsappDisplay || contact.whatsappNumber}
                    </p>
                  </div>
                </a>
              )}

              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-start gap-4 rounded-3xl border border-white/10 bg-charcoal p-7 transition-all hover:border-flame/50"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-flame/15 text-flame">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-bold text-ivory group-hover:text-amber">
                      Email
                    </h2>
                    <p className="mt-1 text-sm text-muted">{contact.email}</p>
                  </div>
                </a>
              )}

              {contact.location && (
                <div className="flex items-start gap-4 rounded-3xl border border-white/10 bg-charcoal p-7">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-flame/15 text-flame">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-bold text-ivory">
                      Location
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      {contact.location}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-[2rem] border border-white/10 bg-charcoal/80 p-8 sm:p-12 text-center space-y-4">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-flame/15 text-amber">
                <Clock className="h-6 w-6" />
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ivory">
                Official Channels Launching Soon
              </h2>
              <p className="mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-muted">
                Our official Instagram handle, WhatsApp community line, and
                business email are currently being finalized ahead of our
                inaugural events. Once published, direct contact actions will
                appear right here.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
