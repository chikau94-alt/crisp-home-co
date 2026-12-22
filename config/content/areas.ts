// Testimonials: REAL customer reviews only, quoted with the customer's
// permission. The section stays hidden while an area's list is empty.
// Never add sample or illustrative quotes here (FTC 16 CFR Part 465).

export interface NeighborhoodTestimonial {
  name: string
  quote: string
  stars: number
}

export interface Neighborhood {
  slug: string
  name: string
  headline: string
  subheadline: string
  description: string
  seoTitle: string
  seoDescription: string
  testimonials: NeighborhoodTestimonial[]
}

export const NEIGHBORHOODS: Neighborhood[] = [
  {
    slug: 'sugar-house',
    name: 'Sugar House',
    headline: 'Premium cleaning, now in Sugar House.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving Sugar House and surrounding streets.',
    seoTitle: 'House Cleaning in Sugar House, Salt Lake City — Crisp Home Co.',
    seoDescription: 'Professional flat-rate home cleaning in Sugar House, Salt Lake City. Instant pricing, no callbacks. Book in under 2 minutes.',
    testimonials: [],
  },
  {
    slug: 'the-avenues',
    name: 'The Avenues',
    headline: 'Premium cleaning, now in The Avenues.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving The Avenues neighborhood and surrounding streets.',
    seoTitle: 'The Avenues House Cleaning Service Salt Lake City — Crisp Home Co.',
    seoDescription: 'Professional flat-rate home cleaning in The Avenues, Salt Lake City. Instant online pricing, vetted cleaners. Book in 2 minutes.',
    testimonials: [],
  },
  {
    slug: 'liberty-wells',
    name: 'Liberty Wells',
    headline: 'Premium cleaning, now in Liberty Wells.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving Liberty Wells and surrounding streets.',
    seoTitle: 'Liberty Wells House Cleaning Salt Lake City — Crisp Home Co.',
    seoDescription: 'Flat-rate home cleaning in Liberty Wells, SLC. See your exact price instantly — no quotes, no callbacks. Book online in minutes.',
    testimonials: [],
  },
  {
    slug: 'east-bench',
    name: 'East Bench',
    headline: 'Premium cleaning, now in East Bench.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving East Bench and the foothills neighborhoods.',
    seoTitle: 'East Bench House Cleaning Salt Lake City — Crisp Home Co.',
    seoDescription: 'Professional home cleaning in East Bench, Salt Lake City. Flat-rate pricing, vetted cleaners, instant online booking.',
    testimonials: [],
  },
  {
    slug: 'millcreek',
    name: 'Millcreek',
    headline: 'Premium cleaning, now in Millcreek.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving Millcreek and surrounding neighborhoods.',
    seoTitle: 'Millcreek House Cleaning Service Utah — Crisp Home Co.',
    seoDescription: 'Flat-rate home cleaning in Millcreek, UT. Book online in 2 minutes. No hourly billing, no surprises.',
    testimonials: [],
  },
  {
    slug: 'holladay',
    name: 'Holladay',
    headline: 'Premium cleaning, now in Holladay.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving Holladay and surrounding neighborhoods.',
    seoTitle: 'Holladay House Cleaning Service Utah — Crisp Home Co.',
    seoDescription: 'Professional home cleaning in Holladay, UT. Flat-rate pricing, instant online booking, vetted cleaners.',
    testimonials: [],
  },
  {
    slug: 'foothill',
    name: 'Foothill',
    headline: 'Premium cleaning, now in Foothill.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving the Foothill neighborhood and University area.',
    seoTitle: 'Foothill Salt Lake City House Cleaning — Crisp Home Co.',
    seoDescription: 'Flat-rate home cleaning in Foothill, Salt Lake City. Book instantly online. Reliable, vetted cleaners.',
    testimonials: [],
  },
  {
    slug: 'federal-heights',
    name: 'Federal Heights',
    headline: 'Premium cleaning, now in Federal Heights.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving Federal Heights and Capitol Hill area.',
    seoTitle: 'Federal Heights House Cleaning Salt Lake City — Crisp Home Co.',
    seoDescription: 'Premium flat-rate home cleaning in Federal Heights, SLC. Instant pricing, trusted cleaners, book online.',
    testimonials: [],
  },
  {
    slug: 'yalecrest',
    name: 'Yalecrest',
    headline: 'Premium cleaning, now in Yalecrest.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving Yalecrest and Harvard-Yale neighborhood.',
    seoTitle: 'Yalecrest House Cleaning Salt Lake City — Crisp Home Co.',
    seoDescription: 'Professional home cleaning in Yalecrest, Salt Lake City. Transparent flat-rate pricing. Book in under 2 minutes.',
    testimonials: [],
  },
  {
    slug: 'capitol-hill',
    name: 'Capitol Hill',
    headline: 'Premium cleaning, now in Capitol Hill.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving Capitol Hill and surrounding neighborhoods.',
    seoTitle: 'Capitol Hill Salt Lake City House Cleaning — Crisp Home Co.',
    seoDescription: 'Flat-rate home cleaning in Capitol Hill, SLC. No hourly rates, no callbacks. See your price instantly and book online.',
    testimonials: [],
  },
  {
    slug: 'cottonwood-heights',
    name: 'Cottonwood Heights',
    headline: 'Premium cleaning, now in Cottonwood Heights.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving Cottonwood Heights and surrounding neighborhoods.',
    seoTitle: 'Cottonwood Heights House Cleaning Service — Crisp Home Co.',
    seoDescription: 'Professional home cleaning in Cottonwood Heights, UT. Flat-rate pricing, instant booking, trusted cleaners.',
    testimonials: [],
  },
  {
    slug: 'murray',
    name: 'Murray',
    headline: 'Premium cleaning, now in Murray.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving Murray and surrounding neighborhoods.',
    seoTitle: 'Murray Utah House Cleaning Service — Crisp Home Co.',
    seoDescription: 'Affordable flat-rate home cleaning in Murray, UT. Know your price before you book. No hourly billing.',
    testimonials: [],
  },
  {
    slug: 'rose-park',
    name: 'Rose Park',
    headline: 'Premium cleaning, now in Rose Park.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving Rose Park and surrounding neighborhoods.',
    seoTitle: 'Rose Park Salt Lake City House Cleaning — Crisp Home Co.',
    seoDescription: 'Reliable flat-rate home cleaning in Rose Park, SLC. Book online in minutes. No surprise fees.',
    testimonials: [],
  },
  {
    slug: 'taylorsville',
    name: 'Taylorsville',
    headline: 'Premium cleaning, now in Taylorsville.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving Taylorsville and surrounding neighborhoods.',
    seoTitle: 'Taylorsville Utah House Cleaning Service — Crisp Home Co.',
    seoDescription: 'Professional home cleaning in Taylorsville, UT. Flat-rate pricing, instant online booking, vetted cleaners.',
    testimonials: [],
  },
  {
    slug: 'draper',
    name: 'Draper',
    headline: 'Premium cleaning, now in Draper.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving Draper and surrounding neighborhoods.',
    seoTitle: 'Draper Utah House Cleaning Service — Crisp Home Co.',
    seoDescription: 'Premium flat-rate home cleaning in Draper, UT. Instant pricing, no callbacks, book online in 2 minutes.',
    testimonials: [],
  },
  {
    slug: 'west-jordan',
    name: 'West Jordan',
    headline: 'Premium cleaning, now in West Jordan.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving West Jordan and surrounding neighborhoods.',
    seoTitle: 'West Jordan Utah House Cleaning Service — Crisp Home Co.',
    seoDescription: 'Affordable flat-rate home cleaning in West Jordan, UT. Know your exact price before you book. No hourly rates.',
    testimonials: [],
  },
  {
    slug: 'sandy',
    name: 'Sandy',
    headline: 'Premium cleaning, now in Sandy.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving Sandy and surrounding neighborhoods in the south valley.',
    seoTitle: 'Sandy Utah House Cleaning Service — Crisp Home Co.',
    seoDescription: 'Professional flat-rate home cleaning in Sandy, UT. Vetted cleaners, instant pricing, same-week availability. Book in under 2 minutes.',
    testimonials: [],
  },
  {
    slug: 'south-salt-lake',
    name: 'South Salt Lake',
    headline: 'Premium cleaning, now in South Salt Lake.',
    subheadline: 'Flat-rate pricing. No callbacks. Book in under 2 minutes.',
    description: 'Serving South Salt Lake City and surrounding areas.',
    seoTitle: 'South Salt Lake House Cleaning Service — Crisp Home Co.',
    seoDescription: 'Professional flat-rate home cleaning in South Salt Lake, UT. Instant online pricing, vetted cleaners, same-week availability.',
    testimonials: [],
  },
]

export const NEIGHBORHOOD_SLUGS = NEIGHBORHOODS.map(n => n.slug)

export function getNeighborhood(slug: string): Neighborhood | undefined {
  return NEIGHBORHOODS.find(n => n.slug === slug)
}

/**
 * Body copy for the area landing pages. Part of this content pack — replace
 * alongside NEIGHBORHOODS for a new client. `{area}` is substituted with the
 * area name at render time; `*word*` renders italic.
 */
export const AREA_PAGE_COPY = {
  steps: [
    { title: 'Get instant pricing', body: 'Pick your home size and frequency. See your exact price — no callbacks, no estimates.' },
    { title: 'Choose your day',     body: 'Pick a date and 2-hour arrival window that works for you.' },
    { title: 'We handle the rest',  body: 'A vetted Crisp cleaner arrives in {area} on time. You come home to crisp.' },
  ],
  offerSub:      'On every first clean for {area} homes, on top of the full deep clean.',
  finalCtaTitle: 'Ready for a *crisp* home?',
} as const

