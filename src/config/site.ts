export const siteConfig = {
  brandName: 'FusionXClub',
  tagline: 'Where Strangers Become Stories.',
  heroSubheadline:
    'Meet new people. Experience something different. Make memories that stay with you.',
  aboutSummary:
    "FusionXClub is more than an event. It's a space where connections begin, conversations flow, and unforgettable memories are created. We bring people together through thoughtfully curated social experiences.",
  logo: {
    src: '/brand/fusionxclub-logo.webp',
    fallbackSrc: '/brand/fusionxclub-logo.png',
    alt: 'FusionXClub Phoenix Emblem',
  },
  contact: {
    // Populate with real FusionXClub business details when ready.
    // Empty values are automatically hidden or shown as "Not yet configured".
    email: '' as string,
    whatsappNumber: '' as string,
    whatsappDisplay: '' as string,
    location: '' as string,
    instagramUrl: '' as string,
    instagramHandle: '' as string,
  },
  booking: {
    platformName: 'KonfHub',
    comingSoonLabel: 'Coming Soon',
    comingSoonHelper:
      'Bookings will open via KonfHub once event dates and venues are officially announced.',
  },
  navigation: [
    { label: 'Home', path: '/' },
    { label: 'Events', path: '/events' },
    { label: 'Experiences', path: '/experiences' },
    { label: 'About Us', path: '/about' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ],
} as const
