import type { FusionEvent } from '../types'

/**
 * Centralized event catalog.
 * Note: Current entries are illustrative demonstration concepts.
 * Replace with confirmed FusionXClub events and add KonfHub `bookingUrl` links when ready.
 */
export const eventsData: FusionEvent[] = [
  {
    id: 'evt-fusion-social',
    slug: 'fusion-social',
    title: 'Fusion Social',
    tagline: 'An evening of effortless conversations, warm music & new faces.',
    description:
      'Designed for people who want more than small talk. Fusion Social blends curated icebreakers, ambient rooftop acoustics, and relaxed lounge zones so arriving solo feels natural and leaving with new friends feels inevitable.',
    category: 'Social Gathering',
    coverImage: '/images/experiences/social-get-together.webp',
    posterImage: '/images/events/poster-fusion-social.webp',
    date: 'Concept Preview — Date TBA',
    startTime: '6:30 PM',
    endTime: '10:30 PM',
    venue: 'Curated Rooftop Lounge (TBA)',
    startingPrice: null,
    status: 'coming_soon',
    featured: false,
    isDemoConcept: true,
    highlights: [
      'Guided zero-awkwardness social icebreakers',
      'Warm acoustic & vinyl-inspired sunset set',
      'Solo-attendee friendly welcome hosts',
      'Curated conversational table prompts',
    ],
    activities: [
      'Welcome Mixer & Story Cards',
      'Small-Group Rotation Games',
      'Sunset Acoustic Session',
      'Open Lounge Hangout',
    ],
    faqs: [
      {
        question: 'Can I attend Fusion Social on my own?',
        answer:
          'Yes! Most guests arrive solo. Our hosts facilitate warm introductions right from check-in so nobody is left standing awkwardly.',
      },
      {
        question: 'When will tickets be available?',
        answer:
          'This is a preview concept. Once the official date and venue are locked, booking links will open via KonfHub.',
      },
    ],
    mapUrl: '',
    bookingUrl: '',
  },
  {
    id: 'evt-after-hours',
    slug: 'after-hours',
    title: 'After Hours',
    tagline: 'High-energy DJ sets, golden-amber lighting & an electric dance floor.',
    description:
      'When the sun drops, After Hours turns up the tempo. Expect melodic house, afro-fusion, and crowd-favorite grooves in a sleek obsidian-and-amber setting built for movement, rhythm, and shared euphoria.',
    category: 'DJ Night',
    coverImage: '/images/events/featured-dj.webp',
    posterImage: '/images/events/poster-after-hours.webp',
    date: 'Concept Preview — Date TBA',
    startTime: '8:30 PM',
    endTime: '1:00 AM',
    venue: 'Signature Nightlife Space (TBA)',
    startingPrice: null,
    status: 'featured',
    featured: true,
    isDemoConcept: true,
    highlights: [
      'Headline & guest DJ sets with warm amber visual production',
      'High-energy yet welcoming community crowd',
      'Dedicated chill lounge zone for catching your breath',
      'Curated sound design without overwhelming volume distortion',
    ],
    activities: [
      'Warm-Up Melodic Set',
      'Peak-Hour Afro & House Fusion',
      'Community Dance Floor Moments',
      'Late-Night Encore Session',
    ],
    faqs: [
      {
        question: 'Is this a standard nightclub party?',
        answer:
          'No. After Hours is curated around FusionXClub’s community ethos—respectful energy, great music, and a crowd that genuinely wants to vibe together.',
      },
      {
        question: 'How do I book a spot?',
        answer:
          'Bookings are coming soon. When announced, you will be able to reserve your pass directly through KonfHub.',
      },
    ],
    mapUrl: '',
    bookingUrl: '',
  },
  {
    id: 'evt-connection-club',
    slug: 'the-connection-club',
    title: 'The Connection Club',
    tagline: 'Intimate tables, thoughtful prompts, and stories worth staying for.',
    description:
      'An intimate, phone-light evening crafted for genuine human connection. Gather around candlelit tables for structured yet playful conversation rounds, interactive storytelling, and warm hospitality.',
    category: 'Community Meetup',
    coverImage: '/images/experiences/community-meetup.webp',
    posterImage: '/images/events/poster-connection-club.webp',
    date: 'Concept Preview — Date TBA',
    startTime: '7:00 PM',
    endTime: '10:00 PM',
    venue: 'Intimate Café & Lounge (TBA)',
    startingPrice: null,
    status: 'coming_soon',
    featured: false,
    isDemoConcept: true,
    highlights: [
      'Intimate capped seating for meaningful conversations',
      'Thoughtfully designed prompt decks & group games',
      'Warm, unhurried café-lounge atmosphere',
      'Ideal for newcomers looking to build real friendships',
    ],
    activities: [
      'Table Check-In & Warm-Up',
      'Curated Story Exchange',
      'Interactive Group Challenge',
      'Open Coffee & Dessert Social',
    ],
    faqs: [
      {
        question: 'What is the group size?',
        answer:
          'The Connection Club is intentionally kept intimate so every voice is heard and conversations flow naturally.',
      },
      {
        question: 'Do I need to prepare anything?',
        answer:
          'Nothing at all—just bring your curiosity and an open mind.',
      },
    ],
    mapUrl: '',
    bookingUrl: '',
  },
]
