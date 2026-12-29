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
    headline: 'Back from Sugar House Park, and the house is done.',
    subheadline: 'Flat price by home size, a 2-hour arrival window you pick, and a photo of every room in your inbox.',
    description: 'Serving Sugar House and surrounding streets.',
    seoTitle: 'House Cleaning in Sugar House, Salt Lake City — Crisp Home Co.',
    seoDescription: 'House cleaning in Sugar House, Salt Lake City, at a flat price by home size. See your exact price online, pick a 2-hour window, and get a photo report.',
    testimonials: [],
  },
  {
    slug: 'the-avenues',
    name: 'The Avenues',
    headline: 'Steep street, old trim, one flat price in The Avenues.',
    subheadline: 'The first visit is a full deep clean: baseboards wiped by hand, door frames and sills detailed, vents dusted.',
    description: 'Serving The Avenues neighborhood and surrounding streets.',
    seoTitle: 'The Avenues House Cleaning Service Salt Lake City — Crisp Home Co.',
    seoDescription: 'House cleaning for Avenues homes in Salt Lake City: a flat price by size, a first deep clean that wipes baseboards by hand, and a photo report every visit.',
    testimonials: [],
  },
  {
    slug: 'liberty-wells',
    name: 'Liberty Wells',
    headline: 'A Liberty Wells bungalow, deep cleaned from $220.',
    subheadline: 'Under 1,500 sq ft? $220 for the first deep clean, then $160 every two weeks or $145 weekly.',
    description: 'Serving Liberty Wells and surrounding streets.',
    seoTitle: 'Liberty Wells House Cleaning Salt Lake City — Crisp Home Co.',
    seoDescription: 'Flat-rate house cleaning in Liberty Wells, SLC. Homes under 1,500 sq ft are $220 for the first deep clean, then $160 bi-weekly. Book online in minutes.',
    testimonials: [],
  },
  {
    slug: 'east-bench',
    name: 'East Bench',
    headline: 'Canyon wind, big windows, one flat price on the East Bench.',
    subheadline: 'Your finished basement counts toward your size, and up to three bathrooms are included in every rate.',
    description: 'Serving East Bench and the foothills neighborhoods.',
    seoTitle: 'East Bench House Cleaning Salt Lake City — Crisp Home Co.',
    seoDescription: 'House cleaning on the East Bench in Salt Lake City, priced by square footage with the basement counted. Up to 3 bathrooms included. Book online.',
    testimonials: [],
  },
  {
    slug: 'millcreek',
    name: 'Millcreek',
    headline: 'Your Millcreek price, without the walkthrough.',
    subheadline: 'Pick your home size and how often. The number you see is the number you pay.',
    description: 'Serving Millcreek and surrounding neighborhoods.',
    seoTitle: 'Millcreek House Cleaning Service Utah — Crisp Home Co.',
    seoDescription: 'Flat-rate house cleaning in Millcreek, UT. Pick your home size and how often, and the price you see is the price you pay. No walkthrough, no callback.',
    testimonials: [],
  },
  {
    slug: 'holladay',
    name: 'Holladay',
    headline: 'A big Holladay house, priced before anyone shows up.',
    subheadline: 'One flat rate by size. Up to 3 bathrooms included, $20 for each one after that.',
    description: 'Serving Holladay and surrounding neighborhoods.',
    seoTitle: 'Holladay House Cleaning Service Utah — Crisp Home Co.',
    seoDescription: 'House cleaning in Holladay, UT at one flat rate by home size, set before you book. Up to 3 bathrooms included, $20 for each one after that.',
    testimonials: [],
  },
  {
    slug: 'foothill',
    name: 'Foothill',
    headline: 'Back from the trail to a clean Foothill house.',
    subheadline: 'A photo of every room lands in your inbox when it\'s done, so you can check it from work.',
    description: 'Serving the Foothill neighborhood and University area.',
    seoTitle: 'Foothill Salt Lake City House Cleaning — Crisp Home Co.',
    seoDescription: 'House cleaning in the Foothill area of Salt Lake City: a flat price by size, the same written checklist every visit, and a photo report by email.',
    testimonials: [],
  },
  {
    slug: 'federal-heights',
    name: 'Federal Heights',
    headline: 'The same cleaner for your Federal Heights home, whenever possible.',
    subheadline: 'Crisp Members keep their price locked for 12 months and get one extra detail task every visit.',
    description: 'Serving Federal Heights and Capitol Hill area.',
    seoTitle: 'Federal Heights House Cleaning Salt Lake City — Crisp Home Co.',
    seoDescription: 'House cleaning in Federal Heights, SLC: the same cleaner whenever possible, a price locked for 12 months on a membership, and a photo report every visit.',
    testimonials: [],
  },
  {
    slug: 'yalecrest',
    name: 'Yalecrest',
    headline: 'Your Yalecrest Tudor, cleaned to a written list.',
    subheadline: 'A first deep clean that details the sills and trim, and a free re-clean if you tell us within 48 hours that anything was missed.',
    description: 'Serving Yalecrest and Harvard-Yale neighborhood.',
    seoTitle: 'Yalecrest House Cleaning Salt Lake City — Crisp Home Co.',
    seoDescription: 'House cleaning in Yalecrest, Salt Lake City: a flat price by size, a first deep clean that details sills and trim, and a free re-clean if anything is missed.',
    testimonials: [],
  },
  {
    slug: 'capitol-hill',
    name: 'Capitol Hill',
    headline: 'Condo or Victorian, your Capitol Hill price is on the screen.',
    subheadline: 'Leave a lockbox code, pick a 2-hour window, and get a photo report when it\'s done.',
    description: 'Serving Capitol Hill and surrounding neighborhoods.',
    seoTitle: 'Capitol Hill Salt Lake City House Cleaning — Crisp Home Co.',
    seoDescription: 'Flat-rate house cleaning on Capitol Hill, SLC, for historic homes and condos alike. Priced by square footage, shown before you book, locked when you do.',
    testimonials: [],
  },
  {
    slug: 'cottonwood-heights',
    name: 'Cottonwood Heights',
    headline: 'Go ski. Your Cottonwood Heights house gets cleaned anyway.',
    subheadline: 'A recurring plan on a day you set once, at a price locked for 12 months.',
    description: 'Serving Cottonwood Heights and surrounding neighborhoods.',
    seoTitle: 'Cottonwood Heights House Cleaning Service — Crisp Home Co.',
    seoDescription: 'House cleaning in Cottonwood Heights, UT on a recurring plan with your price locked for 12 months. Flat rate by home size, booked online in minutes.',
    testimonials: [],
  },
  {
    slug: 'murray',
    name: 'Murray',
    headline: 'Pick a 2-hour window. Your Murray home gets the full checklist.',
    subheadline: 'Any day in the next 30 days, starting tomorrow. Your price is on the screen before you book.',
    description: 'Serving Murray and surrounding neighborhoods.',
    seoTitle: 'Murray Utah House Cleaning Service — Crisp Home Co.',
    seoDescription: 'House cleaning in Murray, UT at a flat price by home size. Book any day from tomorrow in a 2-hour arrival window. No hourly billing.',
    testimonials: [],
  },
  {
    slug: 'rose-park',
    name: 'Rose Park',
    headline: 'Your Rose Park home, deep cleaned from $220.',
    subheadline: 'A flat price by size, with the inside of the oven and fridge free on your first clean.',
    description: 'Serving Rose Park and surrounding neighborhoods.',
    seoTitle: 'Rose Park Salt Lake City House Cleaning — Crisp Home Co.',
    seoDescription: 'House cleaning in Rose Park, Salt Lake City, from $220 for the first deep clean. Inside of the oven and fridge free on your first clean. Book online.',
    testimonials: [],
  },
  {
    slug: 'taylorsville',
    name: 'Taylorsville',
    headline: 'Every level of a Taylorsville split-level, one flat price.',
    subheadline: '1,500 to 2,500 sq ft: $300 for the first deep clean, then $200 every two weeks.',
    description: 'Serving Taylorsville and surrounding neighborhoods.',
    seoTitle: 'Taylorsville Utah House Cleaning Service — Crisp Home Co.',
    seoDescription: 'House cleaning in Taylorsville, UT. Homes from 1,500 to 2,500 sq ft are $300 for the first deep clean, then $200 bi-weekly. Book online in minutes.',
    testimonials: [],
  },
  {
    slug: 'draper',
    name: 'Draper',
    headline: 'Five bathrooms in Draper? You\'ll see the price before you book.',
    subheadline: 'Up to three bathrooms included, $20 for each extra. Homes over 4,500 sq ft get a custom quote.',
    description: 'Serving Draper and surrounding neighborhoods.',
    seoTitle: 'Draper Utah House Cleaning Service — Crisp Home Co.',
    seoDescription: 'House cleaning in Draper, UT for larger homes: a flat price by square footage, up to 3 bathrooms included, $20 per extra bathroom. Book online.',
    testimonials: [],
  },
  {
    slug: 'west-jordan',
    name: 'West Jordan',
    headline: 'A West Jordan family kitchen, scrubbed while you\'re at work.',
    subheadline: 'A flat price by size, a 2-hour arrival window you choose, and a photo report after every clean.',
    description: 'Serving West Jordan and surrounding neighborhoods.',
    seoTitle: 'West Jordan Utah House Cleaning Service — Crisp Home Co.',
    seoDescription: 'House cleaning in West Jordan, UT at a flat price by home size, with a 2-hour arrival window you choose and a photo report after every clean.',
    testimonials: [],
  },
  {
    slug: 'sandy',
    name: 'Sandy',
    headline: 'Your Sandy home on a schedule, at a price locked for a year.',
    subheadline: 'The same cleaner whenever possible, priority rescheduling, and one rotating detail task each visit.',
    description: 'Serving Sandy and surrounding neighborhoods in the south valley.',
    seoTitle: 'Sandy Utah House Cleaning Service — Crisp Home Co.',
    seoDescription: 'House cleaning in Sandy, UT: a flat recurring rate locked for 12 months, the same cleaner whenever possible, and a photo report every visit.',
    testimonials: [],
  },
  {
    slug: 'south-salt-lake',
    name: 'South Salt Lake',
    headline: 'A South Salt Lake condo, cleaned to the same list as a big house.',
    subheadline: 'Most condos and townhomes here are $220 for the first deep clean and $160 bi-weekly after that.',
    description: 'Serving South Salt Lake City and surrounding areas.',
    seoTitle: 'South Salt Lake House Cleaning Service — Crisp Home Co.',
    seoDescription: 'House cleaning in South Salt Lake, UT. Most condos and townhomes are $220 for the first deep clean and $160 bi-weekly. Same checklist as any house.',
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
    { title: 'See your price now', body: 'Pick your home size and how often, and your exact price is on the screen. No callback, no estimate.' },
    { title: 'Choose your day',    body: 'Any day in the next 30 days, starting tomorrow, in a 2-hour arrival window you pick.' },
    { title: 'Get the photos',     body: 'A vetted, insured cleaner works through the Crisp Standard in your {area} home, and a photo of every room lands in your inbox when it\'s done.' },
  ],
  offerSub:      'On every first clean for {area} homes, on top of the full deep clean.',
  finalCtaTitle: 'Know the price *before* anyone knocks.',
} as const
