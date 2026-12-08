import { readTwilio, twiml, xmlEsc } from '@/lib/twilioWebhook'

// Incoming call to the Crisp Twilio number → ring Chika's phone for 20 seconds.
// If he doesn't pick up, /after texts the caller a booking link.
export async function POST(req: Request) {
  const p = await readTwilio(req, '/api/twilio/voice')
  if (!p) return new Response('Forbidden', { status: 403 })
  const to = process.env.ADMIN_PHONE
  if (!to) return twiml('<Redirect method="POST">/api/twilio/voice/after</Redirect>')
  // Show the real caller's number on Chika's phone.
  return twiml(
    `<Dial timeout="20" callerId="${xmlEsc(p.From ?? '')}" action="/api/twilio/voice/after" method="POST">${xmlEsc(to)}</Dial>`
  )
}
