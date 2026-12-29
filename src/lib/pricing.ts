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
 *
 * Offer v2 (2026-12-08):
 *   - Bathrooms above `includedBathrooms` add `extraBathroom` to every visit.
 *   - Add-ons listed in `firstCleanFree` (inside oven, inside fridge) are free on
 *     the first clean and charged at their normal price on later visits.
 *   - Monthly plans get a `laterVisitTotal`, so later monthly visits can be charged.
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
  bathrooms: number // full bathrooms in the home
}

/** Bathroom surcharge applied to every visit. */
export function extraBathroomCharge(bathrooms: number): number {
  const extra = Math.max(0, Math.floor(bathrooms || 0) - ADDON.includedBathrooms)
  return extra * ADDON.extraBathroom
}

/** True when an add-on is included free on the first clean. */
export function freeOnFirstClean(key: 'oven' | 'fridge'): boolean {
  return (ADDON.firstCleanFree as readonly string[]).includes(key)
}

// ─── Price breakdown types ────────────────────────────────────────────────────

/** One-time or monthly booking: single price per visit */
export interface SinglePriceBreakdown {
  kind: 'single'
  isMonthly: boolean
  baseRate: number
  heavySurcharge: number
  petsCharge: number
  bathroomCharge: number
  alacarteCharge: number      // first clean (free add-ons excluded)
  total: number               // what is charged for the first clean
  laterVisitTotal: number     // monthly: each later visit (free add-ons charged)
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
  bathroomCharge: number
  firstAlacarteCharge: number     // free first-clean add-ons excluded
  recurringAlacarteCharge: number // every add-on charged
  firstVisitTotal: number
  recurringTotal: number
}

export type PriceBreakdown = SinglePriceBreakdown | RecurringPriceBreakdown

// ─── Calculation ──────────────────────────────────────────────────────────────

export function calculatePrice(
  band: SizeBand,
  frequency: Frequency,
  addons: AddOns,
  opts: { firstClean?: boolean } = {}
): PriceBreakdown {
  const rates = RATE_CARD[band]
  // The first-clean offer applies to a customer's first clean only. The browser
  // can't know who is returning, so it always shows first-clean prices; the
  // server passes firstClean: false for returning customers.
  const firstClean = opts.firstClean ?? true

  // Step 5: à-la-carte totals. Free first-clean add-ons are excluded from the
  // first visit only; every later visit pays for whatever is selected.
  const ovenPrice   = addons.oven   ? ADDON.oven   : 0
  const fridgePrice = addons.fridge ? ADDON.fridge : 0
  const qtyItems    = addons.windows * ADDON.windowPerUnit + addons.laundry * ADDON.laundryPerLoad
  const recurringAlacarte = ovenPrice + fridgePrice + qtyItems
  const firstAlacarte =
    (firstClean && freeOnFirstClean('oven')   ? 0 : ovenPrice) +
    (firstClean && freeOnFirstClean('fridge') ? 0 : fridgePrice) +
    qtyItems

  // Step 4: pets charge, and the bathroom surcharge (every visit)
  const petsCharge     = addons.pets ? ADDON.pets : 0
  const bathroomCharge = extraBathroomCharge(addons.bathrooms)

  if (frequency === 'onetime' || frequency === 'monthly') {
    // Monthly uses the one-time rate every visit (infrequent cleans take longer)
    const base  = rates.onetime
    // Step 3: heavy surcharge
    const heavy = addons.heavyDirty ? Math.round(base * ADDON.heavyDirtyPct) : 0
    return {
      kind:            'single',
      isMonthly:       frequency === 'monthly',
      baseRate:        base,
      heavySurcharge:  heavy,
      petsCharge,
      bathroomCharge,
      alacarteCharge:  firstAlacarte,
      total:           base + heavy + petsCharge + bathroomCharge + firstAlacarte,
      laterVisitTotal: base + heavy + petsCharge + bathroomCharge + recurringAlacarte,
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
    bathroomCharge,
    firstAlacarteCharge:       firstAlacarte,
    recurringAlacarteCharge:   recurringAlacarte,
    firstVisitTotal:           firstBase + firstHeavy + petsCharge + bathroomCharge + firstAlacarte,
    recurringTotal:            recurringBase + recurringHeavy + petsCharge + bathroomCharge + recurringAlacarte,
  }
}

// ─── Utilities ────────────────────────────────────────────────────────────────

export function fmt(n: number): string {
  return '$' + n.toLocaleString()
}
