import { readTwilio, twiml, sms } from '@/lib/twilioWebhook'
import { siteConfig } from '@config/site.config'
import { getSupabaseAdmin } from '@/lib/supabase/admin'

const BIZ = siteConfig.business

// Runs when the forwarded call ends. Answered → hang up. Missed → text the
// caller right away (they called us, so one reply text is expected), tell
// Chika, and take a voicemail.
export async function POST(req: Request) {
  const p = await readTwilio(req, '/api/twilio/voice/after')
  if (!p) return new Response('Forbidden', { status: 403 })
  if (p.DialCallStatus === 'completed') return twiml('<Hangup/>')

  const caller = p.From ?? ''
  const from = p.To || process.env.TWILIO_FROM_NUMBER!
  const sends: Promise<unknown>[] = []
  if (/^\+1\d{10}$/.test(caller)) {
    sends.push(sms().messages.create({
      from, to: caller,
      body: `Hi, this is Chika at ${BIZ.name}. Sorry I missed your call. You can see your exact price and book in about 2 minutes: ${BIZ.siteUrl}/book. Or reply here and I'll text you back. Reply STOP to opt out.`,
    }))
  }
  if (process.env.ADMIN_PHONE) {
    sends.push(sms().messages.create({
      from, to: process.env.ADMIN_PHONE,
      body: `Missed call from ${caller || 'unknown number'}. They got the auto-text with the booking link. Reply "call" to call them back from the business number.`,
    }))
  }
  if (/^\+1\d{10}$/.test(caller)) {
    sends.push(Promise.resolve(getSupabaseAdmin().from('internal_settings').upsert({ key: 'sms_last_contact', value: caller })))
  }
  await Promise.allSettled(sends)

  return twiml(
    `<Say voice="Polly.Joanna">Thanks for calling ${BIZ.name}. Sorry we missed you. We just texted you a link to see your price and book. You can also leave a message after the tone.</Say>` +
    `<Record maxLength="120" playBeep="true" action="/api/twilio/voice/voicemail" method="POST"/>`
  )
}
