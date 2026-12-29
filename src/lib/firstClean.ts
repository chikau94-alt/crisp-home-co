import { getSupabaseAdmin } from '@/lib/supabase/admin'

/**
 * Whether this email already has a paid Crisp booking (optionally, one created
 * before `before`). Used to apply the first-clean offer (inside oven and fridge
 * free) to a customer's first clean only.
 *
 * Fails open: if the lookup errors, the customer is treated as new, so nobody
 * is overcharged because of a database hiccup.
 */
export async function hasEarlierPaidBooking(email: string, before?: string): Promise<boolean> {
  const clean = email.trim()
  if (!clean) return false
  // Escape LIKE wildcards so "a_b@x.com" only matches itself.
  const pattern = clean.replace(/[\\%_]/g, m => `\\${m}`)

  const db = getSupabaseAdmin()
  let q = db
    .from('bookings')
    .select('id, customers!inner ( email )', { count: 'exact', head: true })
    .ilike('customers.email', pattern)
    .eq('payment_status', 'succeeded')
  if (before) q = q.lt('created_at', before)

  const { count, error } = await q
  if (error) {
    console.error('hasEarlierPaidBooking failed', error)
    return false
  }
  return (count ?? 0) > 0
}
