import { readTwilio, twiml, sms } from '@/lib/twilioWebhook'

// Voicemail left → text Chika the caller and a link to the recording.
export async function POST(req: Request) {
  const p = await readTwilio(req, '/api/twilio/voice/voicemail')
  if (!p) return new Response('Forbidden', { status: 403 })
  if (p.RecordingUrl && process.env.ADMIN_PHONE && Number(p.RecordingDuration ?? 0) > 2) {
    await sms().messages.create({
      from: p.To || process.env.TWILIO_FROM_NUMBER!,
      to: process.env.ADMIN_PHONE,
      body: `Voicemail from ${p.From ?? 'unknown'} (${p.RecordingDuration}s). Listen in your Twilio console under Recordings.`,
    }).catch(e => console.error('voicemail notice failed', e))
  }
  return twiml('<Say voice="Polly.Joanna">Thanks. We will call you back soon.</Say><Hangup/>')
}
