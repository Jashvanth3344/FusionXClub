import type { GalleryItem } from '../types'

/**
 * Illustrative gallery visual assets representing the FusionXClub atmosphere.
 * Ordered so the homepage preview showcases unique, non-repeated photography first.
 * Marked `isIllustrative: true` until genuine event photography is uploaded.
 */
export const galleryData: GalleryItem[] = [
  {
    id: 'gal-01',
    src: '/images/gallery/gallery-01.webp',
    alt: 'Two young Indian friends laughing together at an evening rooftop social',
    caption: 'Golden-hour conversations and unscripted laughter.',
    category: 'Social',
    aspect: 'portrait',
    isIllustrative: true,
  },
  {
    id: 'gal-02',
    src: '/images/gallery/gallery-02.webp',
    alt: 'Engaged audience clapping during an intimate evening performance',
    caption: 'An audience that shows up and celebrates every performer.',
    category: 'Live & Stage',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'gal-03',
    src: '/images/gallery/gallery-03.webp',
    alt: 'DJ adjusting decks under warm golden spotlights and atmospheric haze',
    caption: 'Setting the frequency for the night.',
    category: 'DJ & Music',
    aspect: 'portrait',
    isIllustrative: true,
  },
  {
    id: 'gal-10',
    src: '/images/gallery/gallery-10.webp',
    alt: 'Group of friends sharing a toast with warm golden highlights',
    caption: 'To new connections and nights worth remembering.',
    category: 'Social',
    aspect: 'square',
    isIllustrative: true,
  },
  {
    id: 'gal-07',
    src: '/images/gallery/gallery-07.webp',
    alt: 'Group of young adults laughing during an interactive team game',
    caption: 'Playful energy that breaks every barrier.',
    category: 'Games',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'gal-08',
    src: '/images/gallery/gallery-08.webp',
    alt: 'Acoustic guitarist and vocalist performing under warm rim lighting',
    caption: 'Intimate acoustic sessions under golden stage light.',
    category: 'Live & Stage',
    aspect: 'portrait',
    isIllustrative: true,
  },
  {
    id: 'gal-09',
    src: '/images/gallery/gallery-09.webp',
    alt: 'Outdoor courtyard gathering at dusk with fairy lights',
    caption: 'Dusk settles in as the evening comes alive.',
    category: 'Atmosphere',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'gal-04',
    src: '/images/gallery/gallery-04.webp',
    alt: 'Young Indian adults enjoying music on a warmly lit dance floor',
    caption: 'When the beat drops and the whole room moves together.',
    category: 'DJ & Music',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'gal-05',
    src: '/images/gallery/gallery-05.webp',
    alt: 'Strangers introducing themselves at an icebreaker social circle',
    caption: 'The first five minutes that turn strangers into friends.',
    category: 'Community',
    aspect: 'square',
    isIllustrative: true,
  },
  {
    id: 'gal-06',
    src: '/images/gallery/gallery-06.webp',
    alt: 'Outdoor evening venue with Edison bulbs and guests mingling',
    caption: 'Warm amber lighting and thoughtfully chosen spaces.',
    category: 'Atmosphere',
    aspect: 'portrait',
    isIllustrative: true,
  },
]
