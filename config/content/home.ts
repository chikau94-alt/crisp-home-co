/**
 * Homepage content pack. Everything here is a promise to customers:
 * the checklist must match what cleaners actually do on every visit.
 */

export const CRISP_STANDARD = [
  {
    room: 'Kitchen',
    tasks: [
      'Counters and backsplash wiped and degreased',
      'Sink scrubbed and faucet polished',
      'Stovetop and range hood cleaned',
      'Outside of fridge, oven, dishwasher and microwave wiped',
      'Inside of microwave cleaned',
      'Cabinet fronts spot-cleaned',
      'Floors vacuumed and mopped',
    ],
  },
  {
    room: 'Bathrooms',
    tasks: [
      'Toilet cleaned and disinfected, base included',
      'Shower, tub and tile scrubbed',
      'Glass doors and mirrors streak-free',
      'Sink, counter and fixtures polished',
      'Towels folded or hung',
      'Floors vacuumed and mopped',
    ],
  },
  {
    room: 'Bedrooms and living areas',
    tasks: [
      'Surfaces dusted, top to bottom',
      'Beds made (linens changed if left out)',
      'Light switches and door handles wiped',
      'Glass tables and mirrors cleaned',
      'Carpets vacuumed, hard floors mopped',
      'Trash emptied and liners replaced',
    ],
  },
  {
    room: 'Added on your first clean',
    tasks: [
      'Baseboards wiped by hand',
      'Door frames and window sills detailed',
      'Vents, blinds and ceiling fans dusted',
      'Behind and under reachable furniture',
      'Built-up grime in kitchen and baths removed',
    ],
  },
] as const

export const HOME_FAQ = [
  {
    q: 'How much does house cleaning cost in Salt Lake City?',
    a: 'With us, a bi-weekly clean runs $160 to $320 per visit depending on home size, and weekly runs $145 to $290. Your first visit is a deep clean at the one-time rate, $220 to $480. The full rate card is above, and the booking tool shows your exact total before you pay.',
  },
  {
    q: 'Why is my first clean priced higher?',
    a: 'Every new home starts with a deep clean: baseboards, door frames, vents and built-up grime. It takes longer, and it is what makes every visit after it faster and consistent. Recurring visits then drop to the lower recurring rate.',
  },
  {
    q: 'Do I need to be home?',
    a: 'No. Most customers leave a key, a door code or a lockbox. You pick a 2-hour arrival window when you book, and we let you know when the clean is done.',
  },
  {
    q: 'What if something gets missed?',
    a: 'Tell us within 48 hours and we come back to re-clean it at no charge.',
  },
  {
    q: 'When am I charged?',
    a: 'Your first deep clean is charged when you book, and your card is saved. For recurring plans, each visit after that is charged once it is completed.',
  },
  {
    q: 'Do you clean homes over 4,500 square feet?',
    a: 'Yes. Larger homes vary too much for a flat rate, so request a custom quote and we will price it for you.',
  },
  {
    q: 'Do you charge extra for pets?',
    a: 'A flat $15 per visit for homes with pets, for the extra time on hair and dander.',
  },
] as const
