'use server'

import { requireAdmin } from '@/lib/requireAdmin'

import { siteConfig } from '@config/site.config'
import { getStripe } from '@/lib/stripe'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { calculatePrice, fmt, type SizeBand, type Frequency, type AddOns } from '@/lib/pricing'
import type { BookingPayload } from './booking'
import { validatePromoCode } from './promo'
import { hasEarlierPaidBooking } from '@/lib/firstClean'

export interface PaymentSessionResult {
  clientSecret: string
  bookingId: string
  amountToday: number
  isRecurring: boolean
  recurringAmount: number | null
  frequencyLabel: string | null
  discountPercent: number
  discountAmount: number
  /** False for a returning customer: the free oven and fridge are for a first clean only. */
  firstCleanOffer: boolean
}

export async function createPaymentSession(
  payload: BookingPayload
): Promise<PaymentSessionResult> {
  const stripe = getStripe()
  const db     = getSupabaseAdmin()

  const {
    name, email, phone,
    address, neighborhood, notes,
    sizeBand, frequency, pets, heavyDirty, scheduledDate, arrivalWindow,
    oven, fridge, windows, laundry, bathrooms,
    promoCode,
  } = payload

  // ── Server-side price recalculation (never trust the browser) ────────────────
  const addons: AddOns = { pets, heavyDirty, oven, fridge, windows, laundry, bathrooms: Math.min(Math.max(Math.floor(Number(bathrooms) || 1), 1), 12) }
  // Inside oven and fridge are free on a customer's FIRST clean only.
  const firstCleanOffer = !(await hasEarlierPaidBooking(email))
  const pricing        = calculatePrice(sizeBand as SizeBand, frequency as Frequency, addons, { firstClean: firstCleanOffer })

  const isRecurring  = pricing.kind === 'recurring'
  const isMonthly    = pricing.kind === 'single' && pricing.isMonthly
  const baseToday    = isRecurring ? pricing.firstVisitTotal : pricing.total
  // Later-visit price: weekly/bi-weekly recurring rate, or the monthly later-visit total
  const recurringAmt = isRecurring ? pricing.recurringTotal : isMonthly ? pricing.laterVisitTotal : null
  const freqLabel    = isRecurring ? pricing.frequencyLabel  : null

  // ── Server-side promo validation (never trust the browser discount) ───────────
  let discountPercent = 0
  let discountAmount  = 0
  if (promoCode?.trim()) {
    const promo = await validatePromoCode(promoCode)
    if (promo.valid) {
      discountPercent = promo.discountPercent
      discountAmount  = promo.flatDiscount > 0
        ? promo.flatDiscount
        : Math.round(baseToday * promo.discountPercent) / 100
    }
  }

  const amountToday = Math.max(0, baseToday - discountAmount)
  const amountCents    = Math.round(amountToday * 100)

  // ── 1. Create Stripe Customer ─────────────────────────────────────────────────
  const stripeCustomer = await stripe.customers.create({ name, email, phone })

  // ── 2. Create PaymentIntent ───────────────────────────────────────────────────
  // setup_future_usage saves the card for later off-session charges on recurring plans
  const paymentIntent = await stripe.paymentIntents.create({
    amount:              amountCents,
    currency:            'usd',
    customer:            stripeCustomer.id,
    // Save the card for later visits on any repeating plan, monthly included
    setup_future_usage:  isRecurring || isMonthly ? 'off_session' : undefined,
    description:         `${siteConfig.business.name} — ${isRecurring ? 'first deep clean (recurring plan)' : 'one-time deep clean'}`,
    metadata: {
      sizeBand, frequency, scheduledDate, arrivalWindow,
      address, name, email,
    },
  })

  // ── 3. Insert customer row ────────────────────────────────────────────────────
  const { data: customer, error: custErr } = await db
    .from('customers')
    .insert({ name, email, phone, stripe_customer_id: stripeCustomer.id })
    .select('id')
    .single()

  if (custErr || !customer) throw new Error('Failed to save customer: ' + custErr?.message)

  // ── 4. Insert address row ─────────────────────────────────────────────────────
  const { data: addr, error: addrErr } = await db
    .from('addresses')
    .insert({ customer_id: customer.id, street: address, city: siteConfig.business.city, state: siteConfig.business.state, notes: notes || null })
    .select('id')
    .single()

  if (addrErr || !addr) throw new Error('Failed to save address: ' + addrErr?.message)

  // ── 5. Insert booking in 'pending' state ──────────────────────────────────────
  const { data: booking, error: bookingErr } = await db
    .from('bookings')
    .insert({
      customer_id:             customer.id,
      address_id:              addr.id,
      size_band:               sizeBand,
      frequency,
      status:                  'pending',
      scheduled_date:          scheduledDate,
      arrival_window:          arrivalWindow,
      neighborhood:            neighborhood || null,
      stripe_payment_intent_id: paymentIntent.id,
      payment_status:          'pending',
      first_visit_price:       isRecurring ? amountToday            : null,
      recurring_price:         recurringAmt,
      one_time_price:          !isRecurring ? amountToday            : null,
      promo_code:              promoCode?.trim().toUpperCase() || null,
      discount_percent:        discountPercent || null,
      referral_code:           promoCode?.trim().toUpperCase().match(/^[A-Z]+-[A-Z0-9]{4}$/) ? promoCode.trim().toUpperCase() : null,
    })
    .select('id')
    .single()

  if (bookingErr || !booking) throw new Error('Failed to save booking: ' + bookingErr?.message)

  // ── 6. Insert modifier rows (pets/heavy toggles + à-la-carte add-ons) ─────────
  // Generic key/quantity/price rows — works for any business's toggles and
  // add-ons, not just cleaning's. Prices come from config, not hardcoded here.
  const ADDON = siteConfig.services.addonPricing
  const heavyChargeToday = isRecurring
    ? (pricing.kind === 'recurring' ? pricing.firstHeavySurcharge : 0)
    : (pricing.kind === 'single'    ? pricing.heavySurcharge      : 0)

  const modifierRows: { booking_id: string; modifier_key: string; quantity: number; unit_price: number }[] = []
  if (pets)          modifierRows.push({ booking_id: booking.id, modifier_key: 'pets',    quantity: 1,       unit_price: ADDON.pets })
  if (heavyDirty)    modifierRows.push({ booking_id: booking.id, modifier_key: 'heavy',   quantity: 1,       unit_price: heavyChargeToday })
  if (oven)          modifierRows.push({ booking_id: booking.id, modifier_key: 'oven',    quantity: 1,       unit_price: ADDON.oven })
  if (fridge)        modifierRows.push({ booking_id: booking.id, modifier_key: 'fridge',  quantity: 1,       unit_price: ADDON.fridge })
  if (windows > 0)   modifierRows.push({ booking_id: booking.id, modifier_key: 'windows', quantity: windows, unit_price: ADDON.windowPerUnit })
  if (laundry > 0)   modifierRows.push({ booking_id: booking.id, modifier_key: 'laundry', quantity: laundry, unit_price: ADDON.laundryPerLoad })
  modifierRows.push({ booking_id: booking.id, modifier_key: 'bathrooms', quantity: addons.bathrooms, unit_price: 0 })
  const extraBaths = Math.max(0, addons.bathrooms - ADDON.includedBathrooms)
  if (extraBaths > 0) modifierRows.push({ booking_id: booking.id, modifier_key: 'extra_bathrooms', quantity: extraBaths, unit_price: ADDON.extraBathroom })

  if (modifierRows.length > 0) {
    await db.from('booking_modifiers').insert(modifierRows)
  }

  return {
    clientSecret:    paymentIntent.client_secret!,
    bookingId:       booking.id,
    amountToday,
    isRecurring,
    recurringAmount: recurringAmt,
    frequencyLabel:  freqLabel,
    discountPercent,
    discountAmount,
    firstCleanOffer,
  }
}

// ── Off-session charge for a completed recurring visit ─────────────────────────
export async function chargeRecurringVisit(bookingId: string): Promise<void> {
  await requireAdmin()
  const stripe = getStripe()
  const db     = getSupabaseAdmin()

  const { data: booking, error } = await db
    .from('bookings')
    .select('recurring_price, customers ( stripe_customer_id, stripe_payment_method_id )')
    .eq('id', bookingId)
    .single()

  if (error || !booking) throw new Error('Booking not found')

  const customer = booking.customers as unknown as {
    stripe_customer_id: string | null
    stripe_payment_method_id: string | null
  }

  if (!customer?.stripe_customer_id || !customer?.stripe_payment_method_id) {
    throw new Error('No saved payment method for this customer')
  }

  if (!booking.recurring_price) {
    throw new Error('No recurring price set on this booking')
  }

  const amountCents = Math.round(booking.recurring_price * 100)

  await stripe.paymentIntents.create({
    amount:         amountCents,
    currency:       'usd',
    customer:       customer.stripe_customer_id,
    payment_method: customer.stripe_payment_method_id,
    description:    `${siteConfig.business.name} — recurring visit charge`,
    off_session:    true,
    confirm:        true,
    metadata:       { bookingId },
  })
}

export { fmt }
