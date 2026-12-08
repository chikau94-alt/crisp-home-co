import twilio from 'twilio'
import { siteConfig } from '@config/site.config'

/** Read a Twilio webhook and check it really came from Twilio. */
export async function readTwilio(req: Request, path: string): Promise<Record<string, string> | null> {
  let form: FormData
  try { form = await req.formData() } catch { return null }
  const params: Record<string, string> = {}
  form.forEach((v, k) => { params[k] = String(v) })
  const sig = req.headers.get('x-twilio-signature') ?? ''
  const token = process.env.TWILIO_AUTH_TOKEN
  if (!token) return null
  // Twilio signs the exact URL it was configured with. Accept the www and bare domain.
  const urls = [`${siteConfig.business.siteUrl}${path}`, `https://${siteConfig.business.domain}${path}`]
  return urls.some(u => twilio.validateRequest(token, sig, u, params)) ? params : null
}

export function twiml(xml: string): Response {
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><Response>${xml}</Response>`, {
    headers: { 'content-type': 'text/xml' },
  })
}

export const xmlEsc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function sms() {
  return twilio(process.env.TWILIO_ACCOUNT_SID!, process.env.TWILIO_AUTH_TOKEN!)
}
