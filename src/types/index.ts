export type EventStatus = 'upcoming' | 'coming_soon' | 'featured' | 'sold_out'

export type EventCategory =
  | 'Social Gathering'
  | 'DJ Night'
  | 'Music & Live'
  | 'Open Mic'
  | 'Games & Icebreakers'
  | 'Community Meetup'
  | 'Themed Experience'

export interface EventFAQ {
  question: string
  answer: string
}

export interface FusionEvent {
  id: string
  slug: string
  title: string
  tagline: string
  description: string
  category: EventCategory
  coverImage: string
  posterImage: string
  date: string
  startTime: string
  endTime?: string
  venue: string
  city?: string
  startingPrice: string | null
  status: EventStatus
  featured: boolean
  isDemoConcept: boolean
  highlights: string[]
  activities: string[]
  faqs: EventFAQ[]
  mapUrl: string
  /** Leave empty during pre-launch; populate with KonfHub URL when ready */
  bookingUrl: string
}

export interface ExperienceItem {
  id: string
  slug: string
  title: string
  kicker: string
  description: string
  atmosphere: string
  image: string
  imageAlt: string
  highlights: string[]
}

export interface GalleryItem {
  id: string
  src: string
  alt: string
  caption: string
  category: string
  aspect: 'portrait' | 'landscape' | 'square'
  isIllustrative: boolean
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}
