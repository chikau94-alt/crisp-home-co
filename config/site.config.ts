/**
 * SITE CONFIG — the single source of truth for everything business-specific.
 *
 * To launch a new client: copy site.config.example.ts over this file, fill in
 * their values, swap assets in /public, and (only if changing fonts) edit
 * config/fonts.ts. No component edits should be required.
 *
 * Colors flow into Tailwind via CSS variables set on <html> in layout.tsx,
 * so every `bg-navy` / `text-sage` utility renders whatever you set here.
 * (The utility names are legacy from the first brand; `navy` = primary,
 * `sage` = accent, `cream` = surface, `mist` = muted, `white` = paper.)
 */

export interface SiteConfig {
  business: {
    name: string
    tagline: string
    phone: string          // E.164, e.g. '+13852375485' — used in tel: links + schema
    phoneDisplay: string   // human format, e.g. '(385) 237-5485'
    email: string
    domain: string         // bare domain, no protocol
    siteUrl: string        // canonical URL, no trailing slash
    city: string
    state: string          // 2-letter
    serviceAreaLabel: string // e.g. 'Salt Lake City, Utah' — hero pill, footer, OG image
    mailingAddress: string | null // postal address shown in marketing email footers (US law requires one)
    locale: string         // e.g. 'en_US'
    timezone: string       // IANA, e.g. 'America/Denver' — document cron times against this
  }
  branding: {
    colors: {
      primary: string      // dark brand color: heros, headings (legacy class: navy)
      primaryDeep: string  // darker gradient partner (navy-deep)
      accent: string       // buttons/CTA (sage)
      accentSoft: string   // highlights, secondary accents (sage-soft)
      surface: string      // page background (cream)
      surfaceDeep: string  // borders, dividers (cream-deep)
      ink: string          // body text
      inkSoft: string      // secondary text
      muted: string        // faint labels (mist)
      paper: string        // card backgrounds (white)
    }
    logo: {
      text: string             // text wordmark (rendered in display font)
      imagePath: string | null // optional /public path; null = text-only logo
    }
    fonts: {
      display: string // documentation only — actual loaders live in config/fonts.ts
      body: string
    }
  }
  services: {
    sizeBands: readonly {
      readonly id: string
      readonly label: string
      readonly description: string
      readonly rates: { readonly onetime: number; readonly biweekly: number; readonly weekly: number }
    }[]
    frequencies: readonly {
      readonly id: 'weekly' | 'biweekly' | 'monthly' | 'onetime'
      readonly label: string
      readonly description: string
      readonly badge?: string
    }[]
    addonPricing: {
      pets: number           // flat fee
      heavyDirtyPct: number  // e.g. 0.2 = +20% of base
      oven: number
      fridge: number
      windowPerUnit: number
      laundryPerLoad: number
      includedBathrooms: number // bathrooms covered by the base rate
      extraBathroom: number     // per bathroom above includedBathrooms, every visit
      firstCleanFree: readonly ('oven' | 'fridge')[] // add-ons included free on every first clean
    }
  }
  booking: {
    arrivalWindows: readonly { readonly id: string; readonly label: string }[]
    firstVisitLabel: string        // price-panel label for the first visit
    firstVisitChargedLabel: string // payment-step label when recurring
    frequencyStepNote: string      // note under "How often?"
    neighborhoodPlaceholder: string // example neighborhoods in the address step
    currency: string
  }
  copy: {
    hero: {
      headline: string       // plain part, e.g. 'Your home,'
      headlineAccent: string // italic accent part, e.g. 'perfectly crisp.'
      subheadline: string
      ctaPrimary: string
      ctaSecondary: string
      image: { src: string; alt: string } // hero background photo (behind the dark overlay)
    }
    promises: readonly {
      readonly icon: 'clock' | 'card' | 'shield'
      readonly heading: string
      readonly body: string
    }[]
    photoGrid: {
      kicker: string
      title: string
      sub: string
      cta: string
      photos: readonly { readonly src: string; readonly alt: string; readonly label: string }[]
    }
    bookingSection: { kicker: string; title: string; sub: string }
    trustBadges: readonly string[]
    quoteForm: {
      sizeOptions: readonly string[]
      serviceOptions: readonly string[]
    }
  }
  marketing: {
    referral: {
      enabled: boolean
      giveAmount: number      // $ off for the referred friend
      getAmount: number       // $ off reward for the referrer
      rewardExpiryDays: number
    }
    areaOffer: {
      enabled: boolean
      percent: number         // intro discount on area landing pages (also the promo-code suffix)
      defaultSlots: number    // scarcity counter fallback
    }
  }
  integrations: {
    googleAds: { id: string; purchaseLabel: string; leadLabel: string } | null
    ga4Id: string | null
    metaPixelId: string | null
    googleReviewUrl: string | null
  }
  seo: {
    titleDefault: string
    titleTemplate: string
    description: string
    ogDescription: string
    keywords: readonly string[]
    ogDescriptor: string // one-liner on the auto-generated OG share image
    sameAs: readonly string[] // the business's own profiles (Google Maps, Facebook page, Yelp...) for schema.org sameAs
  }
}

export const siteConfig = {
  business: {
    name:             'Crisp Home Co.',
    tagline:          'Come home to crisp.',
    phone:            '+13852375485',
    phoneDisplay:     '(385) 237-5485',
    email:            'hello@crisphomeco.com',
    domain:           'crisphomeco.com',
    siteUrl:          'https://www.crisphomeco.com',
    city:             'Salt Lake City',
    state:            'UT',
    serviceAreaLabel: 'Salt Lake City, Utah',
    mailingAddress:   '3556 S 5600 W, Salt Lake City, UT 84120',
    locale:           'en_US',
    timezone:         'America/Denver',
  },
  branding: {
    colors: {
      primary:     '#1a2b4a',
      primaryDeep: '#11203b',
      accent:      '#9eaa8f',
      accentSoft:  '#b8c4a8',
      surface:     '#f3f5f2',
      surfaceDeep: '#e4e8e1',
      ink:         '#2b2b2b',
      inkSoft:     '#5e6470',
      muted:       '#8a93a3',
      paper:       '#fffdf9',
    },
    logo: {
      text:      'Crisp Home Co.',
      imagePath: null,
    },
    fonts: {
      display: 'Fraunces',
      body:    'Outfit',
    },
  },
  services: {
    sizeBands: [
      { id: 'under1500',  label: 'Under 1,500 sq ft',   description: 'Studio, 1–2 bed condo or apartment', rates: { onetime: 220, biweekly: 160, weekly: 145 } },
      { id: '1500to2500', label: '1,500 – 2,500 sq ft', description: 'Small to mid-size family home',      rates: { onetime: 300, biweekly: 200, weekly: 180 } },
      { id: '2500to3500', label: '2,500 – 3,500 sq ft', description: 'Large family home, 3–4 bedrooms',    rates: { onetime: 390, biweekly: 260, weekly: 235 } },
      { id: '3500to4500', label: '3,500 – 4,500 sq ft', description: 'Executive home, 4–5 bedrooms',       rates: { onetime: 480, biweekly: 320, weekly: 290 } },
    ],
    frequencies: [
      { id: 'weekly',   label: 'Weekly',    description: 'The lowest rate per visit.',          badge: 'Best value' },
      { id: 'biweekly', label: 'Bi-weekly', description: 'A clean every two weeks.',            badge: 'Recommended' },
      { id: 'monthly',  label: 'Monthly',   description: 'Once a month, at the one-time rate.' },
      { id: 'onetime',  label: 'One-time',  description: 'One full deep clean.',                badge: 'Deep clean' },
    ],
    addonPricing: {
      pets:           15,
      heavyDirtyPct:  0.2,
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
    firstVisitLabel:         'First clean (deep clean)',
    firstVisitChargedLabel:  'Charged today (deep clean)',
    frequencyStepNote:       'Recurring plans lock in a lower rate. Your first visit is always a deep clean.',
    neighborhoodPlaceholder: 'Sugar House, Millcreek…',
    currency:                'USD',
  },
  copy: {
    hero: {
      headline:       'Your home,',
      headlineAccent: 'perfectly crisp.',
      subheadline:    'Flat-rate residential cleaning with instant transparent pricing. Book in under two minutes — no callbacks, no quotes, no surprises.',
      ctaPrimary:     'See instant pricing',
      ctaSecondary:   'Get a free quote',
      // ⚠️ PLACEHOLDER PHOTO: generic licensed stock, not a real photo of this
      // business's actual work. Swap for real job photos when available.
      image: {
        src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=80&auto=format&fit=crop',
        alt: 'Spotlessly clean modern kitchen',
      },
    },
    promises: [
      { icon: 'clock',  heading: 'On-time, every time', body: 'We show up in your chosen 2-hour window — or we make it right.' },
      { icon: 'card',   heading: 'Flat-rate pricing',   body: 'Your price is locked the moment you book. No hourly billing, no hidden fees.' },
      { icon: 'shield', heading: 'Re-clean guarantee',  body: 'Not right? We re-clean within 48 hours, free. Still not right? The clean is free.' },
    ],
    photoGrid: {
      kicker: 'Results',
      title:  'What crisp looks like.',
      sub:    'Every room. Every surface. Every visit.',
      cta:    'Book your first clean →',
      // ⚠️ PLACEHOLDER PHOTOS: generic licensed stock, not real completed jobs.
      // Swap for real client work as it comes in.
      photos: [
        { src: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80&auto=format&fit=crop', alt: 'Bright, spotless living room with white sofa',  label: 'Living areas' },
        { src: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80&auto=format&fit=crop',  alt: 'Gleaming white bathroom with fresh towels',     label: 'Bathrooms' },
        { src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&auto=format&fit=crop',  alt: 'Clean modern kitchen with polished counters',   label: 'Kitchens' },
        { src: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&q=80&auto=format&fit=crop',  alt: 'Neatly made bed in a bright, tidy bedroom',     label: 'Bedrooms' },
      ],
    },
    bookingSection: {
      kicker: 'Transparent pricing',
      title:  'Instant Pricing',
      sub:    'Tell us about your home and get your exact price in seconds — no email, no phone call required.',
    },
    trustBadges: [
      'Background-checked cleaners',
      'Flat price by home size',
      'Fully insured',
      'Photo report after every clean',
      'Free re-clean if anything is missed',
    ],
    quoteForm: {
      sizeOptions: [
        'Under 1,500 sq ft',
        '1,500 – 2,500 sq ft',
        '2,500 – 3,500 sq ft',
        '3,500 – 4,500 sq ft',
        'Over 4,500 sq ft',
        'Not sure',
      ],
      serviceOptions: [
        'Recurring cleaning (weekly / bi-weekly)',
        'One-time deep clean',
        'Move-in / move-out clean',
        'Airbnb turnover',
        'Post-construction clean',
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
      enabled:      false, // 30% neighborhood codes retired (Offer v2, Dec 2026)
      percent:      30,
      defaultSlots: 5,
    },
  },
  integrations: {
    googleAds: {
      id:            'AW-18254764683',
      purchaseLabel: '9GlYCKbk2MIcEIu1xoBE',
      leadLabel:     '9GlYCKbk2MIcEIu1xoBE', // TODO: create a distinct Lead conversion action in Google Ads
    },
    ga4Id:           null,
    metaPixelId:     null,
    googleReviewUrl: 'https://g.page/r/CU8X1nsRC-4TEAE/review', // Crisp Home Co. Business Profile review link
  },
  seo: {
    titleDefault:  'Crisp Home Co. — Flat-Rate House Cleaning in Salt Lake City',
    titleTemplate: '%s — Crisp Home Co.', // pages whose title already names the brand use { absolute }
    description:   'House cleaning in Salt Lake City at a flat price by home size. See your exact price before you book, pick a 2-hour arrival window, and get a photo of every room.',
    ogDescription: 'Your exact price before you book, a 2-hour arrival window you pick, and a photo of every room when the clean is done.',
    keywords: [
      'house cleaning Salt Lake City',
      'residential cleaning SLC',
      'maid service Salt Lake City',
      'flat-rate cleaning',
      'home cleaning Utah',
      'Crisp Home Co.',
    ],
    ogDescriptor: 'Your exact price before you book · A 2-hour window you pick · A photo report after every clean',
    // Add each official profile URL as it goes live (Google Maps listing, Facebook page, Yelp, Nextdoor...).
    sameAs: [],
  },
} as const satisfies SiteConfig
