/**
 * Pricing module — calculation logic only.
 *
 * All rates, bands, frequencies, and add-on prices come from config/site.config.ts.
 * Calculation order (unchanged):
 *   1. base = rate for size band + frequency
 *   2. For recurring: firstVisitBase = one-time rate; recurringBase = frequency rate
 *   3. heavySurcharge = heavyDirtyPct of the applicable base
 *   4. petsCharge = flat pets fee if toggled
 *   5. alacarteCharge = sum of à-la-carte items × quantities
 *   6. One-time total = base + heavySurcharge + petsCharge + alacarteCharge
 *   7. Recurring: separate totals for first visit and subsequent visits
 */

import { siteConfig, type SiteConfig } from '@config/site.config'

// ─── Config-driven data (exported under their original names) ─────────────────

export const SIZE_BANDS  = siteConfig.services.sizeBands
// Widened to the interface type so optional fields (badge) stay accessible on
// every entry; the id union stays literal because the interface declares it.
export const FREQUENCIES: SiteConfig['services']['frequencies'] = siteConfig.services.frequencies

export type SizeBand  = (typeof SIZE_BANDS)[number]['id']
export type Frequency = (typeof FREQUENCIES)[number]['id']

type Rates = (typeof SIZE_BANDS)[number]['rates']

export const RATE_CARD = Object.fromEntries(
  SIZE_BANDS.map(b => [b.id, b.rates])
) as Record<SizeBand, Rates>

export const ARRIVAL_WINDOWS = siteConfig.booking.arrivalWindows

export const WINDOW_LABELS: Record<string, string> = Object.fromEntries(
  ARRIVAL_WINDOWS.map(w => [w.id, w.label])
)

const ADDON = siteConfig.services.addonPricing

// ─── Add-ons ──────────────────────────────────────────────────────────────────

export interface AddOns {
  pets: boolean
  heavyDirty: boolean
  oven: boolean
  fridge: boolean
  windows: number  // quantity; 0 = not selected
  laundry: number  // quantity; 0 = not selected
}

// ─── Price breakdown types ────────────────────────────────────────────────────

/** One-time or monthly booking: single price per visit */
export interface SinglePriceBreakdown {
  kind: 'single'
  isMonthly: boolean
  baseRate: number
  heavySurcharge: number
  petsCharge: number
  alacarteCharge: number
  total: number
}

/** Weekly or bi-weekly booking: different price for first vs subsequent visits */
export interface RecurringPriceBreakdown {
  kind: 'recurring'
  /** "week" | "2 weeks" */
  frequencyLabel: string
  firstVisitBaseRate: number
  recurringBaseRate: number
  firstHeavySurcharge: number
  recurringHeavySurcharge: number
  petsCharge: number
  alacarteCharge: number
  firstVisitTotal: number
  recurringTotal: number
}

export type PriceBreakdown = SinglePriceBreakdown | RecurringPriceBreakdown

// ─── Calculation ──────────────────────────────────────────────────────────────

export function calculatePrice(
  band: SizeBand,
  frequency: Frequency,
  addons: AddOns
): PriceBreakdown {
  const rates = RATE_CARD[band]

  // Step 5: à-la-carte total
  const alacarteCharge =
    (addons.oven    ? ADDON.oven   : 0) +
    (addons.fridge  ? ADDON.fridge : 0) +
    addons.windows * ADDON.windowPerUnit +
    addons.laundry * ADDON.laundryPerLoad

  // Step 4: pets charge
  const petsCharge = addons.pets ? ADDON.pets : 0

  if (frequency === 'onetime' || frequency === 'monthly') {
    // Monthly uses the one-time rate every visit (infrequent cleans take longer)
    const base  = rates.onetime
    // Step 3: heavy surcharge
    const heavy = addons.heavyDirty ? Math.round(base * ADDON.heavyDirtyPct) : 0
    return {
      kind:           'single',
      isMonthly:      frequency === 'monthly',
      baseRate:       base,
      heavySurcharge: heavy,
      petsCharge,
      alacarteCharge,
      total:          base + heavy + petsCharge + alacarteCharge,
    }
  }

  // Weekly / bi-weekly: first visit = one-time rate; subsequent = frequency rate
  const firstBase     = rates.onetime
  const recurringBase = frequency === 'weekly' ? rates.weekly : rates.biweekly

  const firstHeavy     = addons.heavyDirty ? Math.round(firstBase     * ADDON.heavyDirtyPct) : 0
  const recurringHeavy = addons.heavyDirty ? Math.round(recurringBase * ADDON.heavyDirtyPct) : 0

  return {
    kind:                      'recurring',
    frequencyLabel:            frequency === 'weekly' ? 'week' : '2 weeks',
    firstVisitBaseRate:        firstBase,
    recurringBaseRate:         recurringBase,
    firstHeavySurcharge:       firstHeavy,
    recurringHeavySurcharge:   recurringHeavy,
    petsCharge,
    alacarteCharge,
    firstVisitTotal:           firstBase + firstHeavy + petsCharge + alacarteCharge,
    recurringTotal:            recurringBase + recurringHeavy + petsCharge + alacarteCharge,
  }
}

// ─── Utilities ────────────────────────────────────────────────────────────────

export function fmt(n: number): string {
  return '$' + n.toLocaleString()
}
