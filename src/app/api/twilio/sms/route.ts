import { readTwilio, twiml, sms } from '@/lib/twilioWebhook'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { siteConfig } from '@config/site.config'

// The business number's text inbox, run from Chika's own phone.
//
// Customer texts the business number  -> forwarded to Chika:
//     "Text from +13855550100: ..."  (that number becomes the "last contact")
// Chika texts the business number:
//     "hi, 10am works"                 -> sent to the last contact, from the business number
//     "+13855550100 hi there"          -> sent to that number
//     "call"  or  "call +13855550100"  -> rings Chika's phone, then connects him to the
//                                         customer showing the business number
// Twilio itself handles STOP / START / HELP opt-outs for customers.

const PHONE = /^\+?1?\s*\(?(\d{3})\)?[\s.-]*(\d{3})[\s.-]*(\d{4})\b/

function e164(raw: string): string | null {
  const m = raw.match(PHONE)
  return m ? `+1${m[1]}${m[2]}${m[3]}` : null
}

async function getLast(): Promise<string | null> {
  const { data } = await getSupabaseAdmin().from('internal_settings').select('value').eq('key', 'sms_last_contact').single()
  return data?.value ?? null
}
async function setLast(n: string) {
  await getSupabaseAdmin().from('internal_settings').upsert({ key: 'sms_last_contact', value: n })
}

export async function POST(req: Request) {
  const p = await readTwilio(req, '/api/twilio/sms')
  if (!p) return new Response('Forbidden', { status: 403 })
  const admin = process.env.ADMIN_PHONE
  const biz   = p.To || process.env.TWILIO_FROM_NUMBER!
  const from  = p.From ?? ''
  const body  = (p.Body ?? '').trim()
  if (!admin || !body) return twiml('')
  const reply = (text: string) => sms().messages.create({ from: biz, to: admin, body: text }).catch(e => console.error('sms reply failed', e))

  // ── A customer (anyone but Chika) ──
  if (from !== admin) {
    if (/^(stop|start|unstop|help|cancel|end|quit|unsubscribe)$/i.test(body)) return twiml('')
    await setLast(from)
    await reply(`Text from ${from}: ${body.slice(0, 1200)}\n(Reply here to answer. "call" to call them.)`)
    return twiml('')
  }

  // ── Chika ──
  const call = body.match(/^call\b\s*(.*)$/i)
  if (call) {
    const target = call[1] ? e164(call[1]) : await getLast()
    if (!target) { await reply('Who should I call? Send "call" plus the number.'); return twiml('') }
    await sms().calls.create({
      from: biz,
      to: admin,
      twiml: `<Response><Say voice="Polly.Joanna">Connecting you to ${target.slice(2).split('').join(' ')}.</Say><Dial callerId="${biz}">${target}</Dial></Response>`,
    }).catch(async e => { console.error('callback failed', e); await reply('Could not start the call. Try again.') })
    return twiml('')
  }

  const direct = e164(body)
  if (direct && !body.replace(PHONE, '').trim()) {
    await reply('Add your message after the number, e.g. "+13855550100 Hi, this is Chika."')
    return twiml('')
  }
  let to: string | null
  let text: string
  if (direct && body.replace(PHONE, '').trim()) {
    to = direct
    text = body.replace(PHONE, '').trim()
  } else {
    to = await getLast()
    text = body
  }
  if (!to) { await reply('No one to reply to yet. Start with the number, e.g. "+13855550100 Hi, this is Chika."'); return twiml('') }

  try {
    await sms().messages.create({ from: biz, to, body: text })
    await setLast(to)
    await reply(`Sent to ${to}.`)
  } catch (e) {
    console.error('relay failed', e)
    await reply(`Could not send to ${to}. ${e instanceof Error ? e.message.slice(0, 120) : ''}`)
  }
  return twiml('')
}
