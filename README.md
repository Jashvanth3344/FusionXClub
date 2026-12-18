# FusionXClub — Official Website

**Where Strangers Become Stories.**

A modern, mobile-first frontend web application for **FusionXClub**, a community-driven event management and social experiences brand.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 6**
- **Tailwind CSS**
- **React Router**
- **Framer Motion** (respecting `prefers-reduced-motion`)
- **Lucide React**

## Getting Started

### Prerequisites

- Node.js 20+ and npm 10+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

This generates the deployable static bundle inside `dist/`.

### Linting & Type Checking

```bash
npm run lint
npx tsc -b
```

## Updating Content & Adding KonfHub Links

All content is centralized so updates require zero layout changes:

- **Brand, Navigation & Contact Info**: `src/config/site.ts`
  - Populate `contact.email`, `contact.whatsappNumber`, `contact.instagramUrl`, `contact.instagramHandle`, and `contact.location` when ready.
- **Events & KonfHub Booking URLs**: `src/data/events.ts`
  - Update event titles, dates, venues, prices, and set `isDemoConcept: false` for confirmed events.
  - Paste each event's KonfHub URL into `bookingUrl`. The `BookNowButton` component automatically switches from `"Coming Soon"` to an active `"Book Now"` external link.
- **Experiences**: `src/data/experiences.ts`
- **Gallery**: `src/data/gallery.ts`
- **FAQs**: `src/data/faq.ts`

## Static Hosting & Domain Deployment

The production output (`dist/`) is a pure static SPA and includes SPA routing rules for:
- **Cloudflare Pages / Netlify**: `public/_redirects`
- **Vercel**: `vercel.json`

### General Deployment Steps

1. Run `npm run build` to generate `dist/`.
2. Connect your repository or upload `dist/` to your static hosting provider (Vercel, Netlify, or Cloudflare Pages).
3. Add your purchased custom domain in the hosting dashboard and update the DNS `A` / `CNAME` records at your domain registrar as instructed by the host.
4. Ensure automatic **SSL/HTTPS** is enabled (provisioned automatically by Vercel, Netlify, and Cloudflare Pages).
