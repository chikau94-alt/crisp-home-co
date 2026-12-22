/**
 * EXAMPLE SITE CONFIG — copy this over site.config.ts for a new client, then
 * fill in every TODO. See NEW_CLIENT.md for the full launch checklist.
 */
import type { SiteConfig } from './site.config'

export const siteConfig: SiteConfig = {
  business: {
    name:             'Acme Home Services',            // TODO client brand name
    tagline:          'Your home, handled.',           // TODO short brand tagline
    phone:            '+18015550100',                  // TODO E.164
    phoneDisplay:     '(801) 555-0100',                // TODO display format
    email:            'hello@acmehomeservices.com',    // TODO sending/contact address (verify domain in Resend)
    domain:           'acmehomeservices.com',
    siteUrl:          'https://acmehomeservices.com',  // no trailing slash
    city:             'Salt Lake City',                // TODO primary city
    state:            'UT',
    serviceAreaLabel: 'Salt Lake City, Utah',
    mailingAddress:   null, // TODO: add the LLC's mailing address or a PO box before follow-up emails send
    locale:           'en_US',
    timezone:         'America/Denver',                // TODO — vercel.json cron hours are written in UTC against this
  },
  branding: {
    colors: {
      primary:     '#1f2937', // TODO dark brand color (heros, headings)
      primaryDeep: '#111827', // darker gradient partner
      accent:      '#10b981', // TODO button/CTA color
      accentSoft:  '#6ee7b7', // lighter accent
      surface:     '#f9fafb', // page background
      surfaceDeep: '#e5e7eb', // borders/dividers
      ink:         '#111827', // body text
      inkSoft:     '#4b5563', // secondary text
      muted:       '#9ca3af', // faint labels
      paper:       '#ffffff', // cards
    },
    logo: {
      text:      'Acme Home Services', // rendered in the display font
      imagePath: null,                 // or '/logo.svg' after dropping a file in /public
    },
    fonts: {
      display: 'Fraunces', // informational — change loaders in config/fonts.ts
      body:    'Outfit',
    },
  },
  services: {
    // Pricing tiers. ids are stored in the database — pick them once and don't rename.
    sizeBands: [
      { id: 'small',  label: 'Small home',  description: 'Up to 1,500 sq ft', rates: { onetime: 200, biweekly: 150, weekly: 135 } },
      { id: 'medium', label: 'Medium home', description: '1,500–2,500 sq ft', rates: { onetime: 280, biweekly: 190, weekly: 170 } },
      { id: 'large',  label: 'Large home',  description: '2,500–3,500 sq ft', rates: { onetime: 360, biweekly: 240, weekly: 220 } },
      { id: 'xlarge', label: 'Extra large', description: '3,500–4,500 sq ft', rates: { onetime: 450, biweekly: 300, weekly: 270 } },
    ],
    frequencies: [
      { id: 'weekly',   label: 'Weekly',    description: 'Always guest-ready.',      badge: 'Best value' },
      { id: 'biweekly', label: 'Bi-weekly', description: 'A clean every two weeks.', badge: 'Most popular' },
      { id: 'monthly',  label: 'Monthly',   description: 'A fresh start each month.' },
      { id: 'onetime',  label: 'One-time',  description: 'A thorough deep clean.' },
    ],
    addonPricing: {
      pets:           15,   // flat $ if pets in home
      heavyDirtyPct:  0.2,  // +20% for heavy/extra-dirty
      oven:           30,
      fridge:         30,
      windowPerUnit:  8,
      laundryPerLoad: 25,
      includedBathrooms: 3,
      extraBathroom:     20,
      firstCleanFree:    ['oven', 'fridge'],
    },
  },
  booking: {
    arrivalWindows: [
      { id: '8-10',  label: '8–10 AM' },
      { id: '10-12', label: '10 AM–12 PM' },
      { id: '12-2',  label: '12–2 PM' },
      { id: '2-4',   label: '2–4 PM' },
      { id: '4-6',   label: '4–6 PM' },
    ],
    firstVisitLabel:         'First visit (deep clean)',
    firstVisitChargedLabel:  'Charged today (first visit)',
    frequencyStepNote:       'Recurring plans lock in a lower rate. Your first visit is always a deep clean.',
    neighborhoodPlaceholder: 'Downtown, Eastside…', // TODO example neighborhoods
    currency:                'USD',
  },
  copy: {
    hero: {
      headline:       'Your home,',            // TODO
      headlineAccent: 'perfectly handled.',    // italic accent portion
      subheadline:    'Flat-rate home services with instant transparent pricing. Book in under two minutes.',
      ctaPrimary:     'See instant pricing',
      ctaSecondary:   'Get a free quote',
      image: {
        // TODO hero background photo (shown behind a dark overlay)
        src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=80&auto=format&fit=crop',
        alt: 'Clean modern kitchen',
      },
    },
    promises: [
      { icon: 'clock',  heading: 'On-time, every time', body: 'We show up in your chosen window — or we make it right.' },
      { icon: 'card',   heading: 'Flat-rate pricing',   body: 'Your price is locked the moment you book. No hourly billing.' },
      { icon: 'shield', heading: 'Satisfaction guarantee', body: 'Not happy? We come back and make it right at no charge.' },
    ],
    photoGrid: {
      kicker: 'Results',
      title:  'What clean looks like.',  // TODO
      sub:    'Every room. Every surface. Every visit.',
      cta:    'Book your first visit →',
      photos: [
        // TODO replace with client photos (or licensed stock). External hosts must be
        // whitelisted in next.config.ts images.remotePatterns.
        { src: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80&auto=format&fit=crop', alt: 'Clean living room', label: 'Living areas' },
        { src: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80&auto=format&fit=crop',  alt: 'Clean bathroom',    label: 'Bathrooms' },
        { src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&auto=format&fit=crop',  alt: 'Clean kitchen',     label: 'Kitchens' },
        { src: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&q=80&auto=format&fit=crop',  alt: 'Clean bedroom',     label: 'Bedrooms' },
      ],
    },
    bookingSection: {
      kicker: 'Transparent pricing',
      title:  'Instant Pricing',
      sub:    'Tell us about your home and get your exact price in seconds — no email, no phone call required.',
    },
    trustBadges: [
      'Background-checked pros',
      'Flat-rate pricing',
      'Fully insured',
      'Same-week availability',
      '100% satisfaction guarantee',
    ],
    quoteForm: {
      sizeOptions: [
        'Small home (under 1,500 sq ft)',
        'Medium home (1,500–2,500 sq ft)',
        'Large home (2,500–3,500 sq ft)',
        'Extra large (3,500–4,500 sq ft)',
        'Bigger / not sure',
      ],
      serviceOptions: [
        'Recurring service (weekly / bi-weekly)', // TODO tailor to the client's services
        'One-time deep clean',
        'Move-in / move-out',
        'Not sure yet',
      ],
    },
  },
  marketing: {
    referral: {
      enabled:          true,
      giveAmount:       50,
      getAmount:        50,
      rewardExpiryDays: 90,
    },
    areaOffer: {
      enabled:      true,
      percent:      30, // intro % off on area landing pages (also the promo-code suffix, e.g. DOWNTOWN30)
      defaultSlots: 5,
    },
  },
  integrations: {
    googleAds:       null, // { id: 'AW-XXXXXXXXXX', purchaseLabel: '…', leadLabel: '…' }
    ga4Id:           null, // 'G-XXXXXXXXXX'
    metaPixelId:     null, // '1234567890'
    googleReviewUrl: null, // 'https://g.page/r/…/review' once their GMB is verified
  },
  seo: {
    titleDefault:  'Acme Home Services — Flat-Rate Home Cleaning in Salt Lake City', // TODO
    titleTemplate: '%s — Acme Home Services',
    description:   'Flat-rate home services with instant transparent pricing. Book in under two minutes.',
    ogDescription: 'Flat-rate home services with instant transparent pricing. Book in minutes.',
    keywords: [
      'house cleaning Salt Lake City', // TODO city + service keywords
      'maid service',
      'flat-rate cleaning',
    ],
    ogDescriptor: 'Flat-rate home services · Instant transparent pricing · Book in minutes',
    sameAs: [], // TODO official profile URLs
  },
}
