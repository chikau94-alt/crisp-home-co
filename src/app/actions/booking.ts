'use server'

import type { SizeBand, Frequency } from '@/lib/pricing'

// Shared shape for a booking form submission. The actual insert + payment
// logic lives in actions/stripe.ts (createPaymentSession) — this file only
// exists to hold the type both that action and BookingFlow.tsx import.
export interface BookingPayload {
  // Customer
  name: string
  email: string
  phone: string
  // Address
  address: string
  neighborhood: string
  notes: string
  // Service
  sizeBand: SizeBand
  frequency: Frequency
  pets: boolean
  heavyDirty: boolean
  scheduledDate: string  // ISO date string (YYYY-MM-DD)
  arrivalWindow: string
  // À-la-carte quantities (0 = not selected)
  oven: boolean
  fridge: boolean
  windows: number
  laundry: number
  bathrooms: number
  // Promo code
  promoCode: string
  discountPercent: number
}
