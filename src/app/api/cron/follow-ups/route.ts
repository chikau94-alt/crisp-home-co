import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { sendAbandonedBookingEmail, sendFollowupEmail, type FollowupKind } from '@/lib/email'

// Called every 15 minutes by a Supabase pg_cron job (see the followups
// migration). Sends:
//   • quote leads:          follow-up at 24h and 3 days (instant reply goes out on submit)
//   • unfinished bookings:  1h, 24h and 3 days
//   • one-time clients:     a rebooking nudge ~14 days after their clean
// Each step is sent once, stops the moment the person books, and never goes to
// anyone who opted out.

const HOUR = 60 * 60 * 1000
const ago = (ms: number) => new Date(Date.now() - ms).toISOString()

async function authorized(req: NextRequest): Promise<boolean> {
  const got = req.headers.get('authorization')
  if (!got) return false
  if (process.env.CRON_SECRET && got === `Bearer ${process.env.CRON_SECRET}`) return true
  const { data } = await getSupabaseAdmin()
    .from('internal_settings').select('value').eq('key', 'followup_cron_secret').single()
  return !!data?.value && got === `Bearer ${data.value}`
}

export async function GET(req: NextRequest) { return run(req) }
export async function POST(req: NextRequest) { return run(req) }

async function run(req: NextRequest) {
  if (!(await authorized(req))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const db = getSupabaseAdmin()

  const { data: optRows } = await db.from('email_optouts').select('email')
  const optedOut = new Set((optRows ?? []).map(r => r.email.toLowerCase()))

  // Emails that already have a paid booking: never chase them.
  const { data: paidRows } = await db
    .from('bookings').select('customers ( email )').eq('payment_status', 'succeeded')
  const booked = new Set(
    (paidRows ?? []).map(r => (r.customers as unknown as { email: string } | null)?.email?.toLowerCase()).filter(Boolean) as string[]
  )
  const skip = (email: string) => optedOut.has(email.toLowerCase()) || booked.has(email.toLowerCase())

  const sent: string[] = []
  const failed: string[] = []
  async function attempt(label: string, fn: () => Promise<void>) {
    try { await fn(); sent.push(label) } catch (e) { console.error('follow-up failed', label, e); failed.push(label) }
  }

  // ── Quote leads ─────────────────────────────────────────────────────────────
  const { data: leads } = await db
    .from('leads')
    .select('id, name, email, size_band, source, status, followup_stage, created_at')
    .in('status', ['new', 'contacted'])
    .neq('source', 'cleaner_application')
    .lt('followup_stage', 2)
    .gte('created_at', ago(10 * 24 * HOUR))
    .lte('created_at', ago(24 * HOUR))

  for (const l of leads ?? []) {
    const age = Date.now() - new Date(l.created_at).getTime()
    const due: FollowupKind | null =
      l.followup_stage === 0 && age >= 24 * HOUR ? 'lead1' :
      l.followup_stage === 1 && age >= 72 * HOUR ? 'lead2' : null
    if (!due) continue
    if (skip(l.email)) {
      await db.from('leads').update({ followup_stage: 2 }).eq('id', l.id)
      continue
    }
    await attempt(`${due}:${l.id}`, async () => {
      await sendFollowupEmail(due, { email: l.email, name: l.name, customQuote: l.size_band === 'over4500' })
      await db.from('leads').update({ followup_stage: l.followup_stage + 1, followup_last_at: new Date().toISOString() }).eq('id', l.id)
    })
  }

  // ── Unfinished bookings ────────────────────────────────────────────────────
  const { data: pending } = await db
    .from('bookings')
    .select('id, created_at, followup_stage, customers ( name, email )')
    .eq('status', 'pending')
    .eq('payment_status', 'pending')
    .lt('followup_stage', 3)
    .gte('created_at', ago(10 * 24 * HOUR))
    .lte('created_at', ago(HOUR))

  const chased = new Set<string>() // one email per person per run, even with several abandoned attempts
  for (const b of pending ?? []) {
    const c = b.customers as unknown as { name: string; email: string } | null
    if (!c?.email) continue
    const age = Date.now() - new Date(b.created_at).getTime()
    const stage = b.followup_stage
    const next = stage === 0 && age >= HOUR ? 1 : stage === 1 && age >= 24 * HOUR ? 2 : stage === 2 && age >= 72 * HOUR ? 3 : 0
    if (!next) continue
    const key = c.email.toLowerCase()
    if (skip(c.email) || chased.has(key)) {
      await db.from('bookings').update({ followup_stage: 3 }).eq('id', b.id)
      continue
    }
    chased.add(key)
    await attempt(`abandoned${next}:${b.id}`, async () => {
      if (next === 1) await sendAbandonedBookingEmail(c.email, c.name.split(' ')[0])
      else await sendFollowupEmail(next === 2 ? 'abandoned2' : 'abandoned3', { email: c.email, name: c.name })
      await db.from('bookings').update({
        followup_stage: next,
        ...(next === 1 ? { abandoned_email_sent_at: new Date().toISOString() } : {}),
      }).eq('id', b.id)
    })
  }

  // ── Rebooking nudge for one-time clients ───────────────────────────────────
  const day = (n: number) => new Date(Date.now() - n * 24 * HOUR).toISOString().split('T')[0]
  const { data: oneTimers } = await db
    .from('bookings')
    .select('id, customer_id, customers ( name, email )')
    .eq('frequency', 'onetime')
    .in('status', ['confirmed', 'completed'])
    .eq('payment_status', 'succeeded')
    .is('rebook_nudge_sent_at', null)
    .lte('scheduled_date', day(14))
    .gte('scheduled_date', day(21))

  for (const b of oneTimers ?? []) {
    const c = b.customers as unknown as { name: string; email: string } | null
    if (!c?.email) continue
    // Already booked again? Then no nudge.
    const { count } = await db
      .from('bookings').select('id', { count: 'exact', head: true })
      .eq('customer_id', b.customer_id).neq('id', b.id).neq('status', 'cancelled').gte('scheduled_date', day(14))
    if (count || optedOut.has(c.email.toLowerCase())) {
      await db.from('bookings').update({ rebook_nudge_sent_at: new Date().toISOString() }).eq('id', b.id)
      continue
    }
    await attempt(`rebook:${b.id}`, async () => {
      await sendFollowupEmail('rebook', { email: c.email, name: c.name })
      await db.from('bookings').update({ rebook_nudge_sent_at: new Date().toISOString() }).eq('id', b.id)
    })
  }

  return NextResponse.json({ sent, failed })
}
