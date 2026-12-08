import { readTwilio, twiml, sms } from '@/lib/twilioWebhook'

// Texts sent to the Crisp Twilio number (including replies to the missed-call
// text) are forwarded to Chika's phone so none get lost. Twilio itself handles
// STOP / START opt-outs.
export async function POST(req: Request) {
  const p = await readTwilio(req, '/api/twilio/sms')
  if (!p) return new Response('Forbidden', { status: 403 })
  const admin = process.env.ADMIN_PHONE
  const body = (p.Body ?? '').trim()
  if (admin && p.From !== admin && body && !/^(stop|start|unstop|help)$/i.test(body)) {
    await sms().messages.create({
      from: p.To || process.env.TWILIO_FROM_NUMBER!,
      to: admin,
      body: `Text from ${p.From}: ${body.slice(0, 1200)}`,
    }).catch(e => console.error('sms forward failed', e))
  }
  return twiml('')
}
