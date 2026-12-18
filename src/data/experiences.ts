import type { ExperienceItem } from '../types'

export const experiencesData: ExperienceItem[] = [
  {
    id: 'exp-meet-connect',
    slug: 'meet-and-connect',
    title: 'Meet & Connect',
    kicker: '01 / Social Gatherings',
    description:
      'Walk in as a stranger, walk out with a circle. Our social mixers use subtle icebreakers and warm hosting so conversations spark naturally without forced networking.',
    atmosphere: 'Rooftop twilight, warm string lights, effortless laughter.',
    image: '/images/experiences/social-get-together.webp',
    imageAlt: 'Young Indian adults laughing and conversing at a warm rooftop gathering',
    highlights: [
      'Solo-friendly welcome',
      'Curated conversation prompts',
      'Zero-pressure mingling',
    ],
  },
  {
    id: 'exp-music-nightlife',
    slug: 'music-and-nightlife',
    title: 'Music & Nightlife',
    kicker: '02 / DJ Nights & Live Sets',
    description:
      'From sunset acoustic grooves to high-energy DJ sets bathed in obsidian and amber, our music nights bring together sound lovers who care about the vibe as much as the beat.',
    atmosphere: 'Deep basslines, golden stage beams, electric crowd energy.',
    image: '/images/experiences/dj-night.webp',
    imageAlt: 'Live DJ night with warm amber stage lighting and an energetic crowd',
    highlights: [
      'Curated DJ & indie lineups',
      'Warm amber visual aesthetic',
      'Respectful, high-vibe crowd',
    ],
  },
  {
    id: 'exp-open-mic',
    slug: 'open-mic-performances',
    title: 'Open Mic & Performances',
    kicker: '03 / Stage & Storytelling',
    description:
      'An encouraging spotlight for poets, acoustic musicians, storytellers, and first-time performers. Share a piece of your world with an audience that genuinely listens.',
    atmosphere: 'Intimate wooden stage, soft golden spotlight, warm applause.',
    image: '/images/experiences/open-mic.webp',
    imageAlt: 'Young performer holding a microphone on a warmly lit intimate stage',
    highlights: [
      'Beginner & seasoned performers welcome',
      'Intimate acoustic setup',
      'Supportive community audience',
    ],
  },
  {
    id: 'exp-games',
    slug: 'games-and-activities',
    title: 'Games & Activities',
    kicker: '04 / Interactive Play',
    description:
      'Nothing breaks the ice faster than shared laughter. Expect team challenges, tabletop strategy, musical trivia, and playful group formats built for instant camaraderie.',
    atmosphere: 'Playful competition, team huddles, spontaneous cheers.',
    image: '/images/experiences/games-activities.webp',
    imageAlt: 'Friends enjoying interactive tabletop and group games at a social event',
    highlights: [
      'Team-based icebreakers',
      'Tabletop & social party games',
      'No prior experience needed',
    ],
  },
  {
    id: 'exp-themed',
    slug: 'themed-experiences',
    title: 'Themed Experiences',
    kicker: '05 / Signature Concepts',
    description:
      'Bespoke evenings built around a distinct mood, dress code, or cultural twist—where music, lighting, and activities align into one cohesive story.',
    atmosphere: 'Editorial styling, immersive lighting, unforgettable moments.',
    image: '/images/experiences/music-night.webp',
    imageAlt: 'Intimate live music performance at a themed evening gathering',
    highlights: [
      'Distinctive visual themes',
      'Curated music & dress aesthetics',
      'Limited-capacity editions',
    ],
  },
  {
    id: 'exp-community',
    slug: 'community-gatherings',
    title: 'Community Gatherings',
    kicker: '06 / Belonging',
    description:
      'Slower-paced meetups designed for deeper conversations, creative exchanges, and building lasting local friendships beyond a single night out.',
    atmosphere: 'Cozy lounge seating, unhurried talks, genuine warmth.',
    image: '/images/experiences/community-meetup.webp',
    imageAlt: 'Young adults seated in a warm lounge having meaningful conversations',
    highlights: [
      'Meaningful group discussions',
      'Creative & social circles',
      'Recurring community bonds',
    ],
  },
]
