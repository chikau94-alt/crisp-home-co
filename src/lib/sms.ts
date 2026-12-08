import { siteConfig } from '@config/site.config'
import twilio from 'twilio'
import { getSupabaseAdmin } from '@/lib/supabase/admin'

// Created on first send, not at import, so builds don't need Twilio credentials.
let _client: ReturnType<typeof twilio> | null = null
function client() {
  if (!_client) _client = twilio(process.env.TWILIO_ACCOUNT_SID!, process.env.TWILIO_AUTH_TOKEN!)
  return _client
}

export async function sendBookingSMS(bookingId: string): Promise<void> {
  const db = getSupabaseAdmin()

  const { data: booking } = await db
    .from('bookings')
    .select(`
      scheduled_date,
      arrival_window,
      frequency,
      size_band,
      one_time_price,
      first_visit_price,
      customers ( name, phone ),
      addresses ( street )
    `)
    .eq('id', bookingId)
    .single()

  if (!booking) return

  const customer = booking.customers as unknown as { name: string; phone: string }
  const address  = booking.addresses  as unknown as { street: string }
  const price    = booking.first_visit_price ?? booking.one_time_price ?? 0

  const body = [
    `🏠 New Crisp booking!`,
    `👤 ${customer.name} · ${customer.phone}`,
    `📍 ${address.street}`,
    `📅 ${booking.scheduled_date} · ${booking.arrival_window}`,
    `🔁 ${booking.frequency} · ${booking.size_band}`,
    `💰 $${price} today`,
    `🔗 ${siteConfig.business.domain}/admin`,
  ].join('\n')

  await client().messages.create({
    body,
    from: process.env.TWILIO_FROM_NUMBER!,
    to:   process.env.ADMIN_PHONE!,
  })
}

interface LeadSMS {
  name: string
  phone: string
  email: string
  sizeBand?: string | null
  serviceType?: string | null
  preferredContact?: string | null
}

// Fires the moment a free-quote lead comes in. Speed-to-lead is everything —
// the goal is to text/call them back within minutes while they're still warm.
export async function sendLeadSMS(lead: LeadSMS): Promise<void> {
  const lines = [
    `🔥 NEW LEAD — call them back fast!`,
    `👤 ${lead.name}`,
    `📞 ${lead.phone}`,
    `✉️ ${lead.email}`,
  ]
  if (lead.sizeBand)         lines.push(`🏠 ${lead.sizeBand}`)
  if (lead.serviceType)      lines.push(`🧽 ${lead.serviceType}`)
  if (lead.preferredContact) lines.push(`💬 Prefers: ${lead.preferredContact}`)
  lines.push(`🔗 ${siteConfig.business.domain}/admin`)

  await client().messages.create({
    body: lines.join('\n'),
    from: process.env.TWILIO_FROM_NUMBER!,
    to:   process.env.ADMIN_PHONE!,
  })
}

/** Text a cleaner their new job and its private link. */
export async function sendCleanerJobSMS(bookingId: string, phone: string, link: string): Promise<void> {
  const { data: b } = await getSupabaseAdmin()
    .from('bookings')
    .select('scheduled_date, arrival_window, addresses ( street )')
    .eq('id', bookingId)
    .single()
  if (!b) return
  const street = (b.addresses as unknown as { street: string } | null)?.street ?? ''
  await client().messages.create({
    body: [
      `New Crisp job: ${b.scheduled_date}, ${b.arrival_window}`,
      street,
      `Job page (add room photos when done): ${link}`,
    ].join('\n'),
    from: process.env.TWILIO_FROM_NUMBER!,
    to:   phone,
  })
}
