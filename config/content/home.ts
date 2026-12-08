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
    a: 'Tell us within 48 hours and we come back and re-clean it free. If it is still not right after that, the whole clean is free.',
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
    q: 'What is included free on my first clean?',
    a: 'Every first clean includes the inside of your oven and fridge at no charge, on top of the full deep clean. Other companies charge extra for both.',
  },
  {
    q: 'Does the number of bathrooms change the price?',
    a: 'Up to three full bathrooms are included in every rate. Each bathroom beyond three adds $20 per visit, and the booking tool shows it before you pay.',
  },
  {
    q: 'How do I know the clean was done properly?',
    a: 'After every visit your cleaner sends a photo report: room-by-room photos checked against the Crisp Standard. You see the result even when you were not home.',
  },
  {
    q: 'Do you charge extra for pets?',
    a: 'A flat $15 per visit for homes with pets, for the extra time on hair and dander.',
  },
] as const

/**
 * The homepage's problem section. Left: what the ideal client is tired of,
 * in their words. Right: the specific, true thing Crisp does about it.
 */
export const PAIN_POINTS = [
  {
    pain: 'Three phone calls and an in-home walkthrough just to find out what it costs.',
    fix: 'Your exact price online in seconds, locked the moment you book.',
  },
  {
    pain: 'Hourly billing that creeps up, and an invoice you have to decode.',
    fix: 'One flat rate by home size. No meter running, no hidden fees.',
  },
  {
    pain: 'Losing a morning waiting for someone who shows up when they show up.',
    fix: 'A 2-hour arrival window you choose. If we are late, we make it right.',
  },
  {
    pain: 'Quality that depends on who comes, slipping a little more each visit.',
    fix: 'A written checklist every cleaner follows, room by room, every visit.',
  },
  {
    pain: 'Paying for a clean, then redoing the corners yourself on Saturday.',
    fix: 'A photo report after every clean, and a re-clean within 48 hours if anything is missed. Still not right? The clean is free.',
  },
] as const

// Signed by the owner. Edit the wording freely; keep it a promise he keeps.
export const FOUNDER_PROMISE = {
  quote:
    'If any room is not right, tell us within 48 hours and we will come back and re-clean it, free. If it is still not right, that clean is free. You should never have to check our work.',
  name: 'Chika',
  role: 'founder of Crisp Home Co.',
} as const

export const GUARANTEE =
  'If any room is not right, tell us within 48 hours and we re-clean it free. If it is still not right, that clean is free.'

/** Recurring plans are sold as a membership. Every perk must be one Crisp delivers. */
export const MEMBERSHIP_PERKS = [
  { title: 'The same cleaner, whenever possible', body: 'Someone who learns your home and how you like it, instead of a new face every visit.' },
  { title: 'Your price, locked for 12 months', body: 'The rate you book at is the rate you pay for a full year.' },
  { title: 'One extra detail, every visit', body: 'We rotate a detail task into each clean: baseboards, then the inside of the fridge, then window sills, and around again.' },
  { title: 'Priority rescheduling', body: 'Members get first pick of open slots when plans change.' },
  { title: 'A photo report after every clean', body: 'Room-by-room photos against the Crisp Standard, sent the moment we finish.' },
] as const

export const CLEANER_PAY_LINE =
  'Our cleaners earn about $30 to $35 an hour, well above the local average. Well-paid cleaners stay, and the person who knows your home keeps coming back.'
