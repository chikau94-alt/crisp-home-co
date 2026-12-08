import { createHmac, timingSafeEqual } from 'crypto'
import { siteConfig } from '@config/site.config'

/**
 * Cleaner job links. A cleaner has no login: each job gets a signed link
 * (/job/<booking id>?t=<token>) that lets them see that one job, upload
 * photos and send the client's photo report. The token is an HMAC of the
 * booking id, so it can't be guessed or reused for another booking.
 */
function secret(): string {
  const s = process.env.JOB_LINK_SECRET || process.env.CRON_SECRET
  if (!s) throw new Error('JOB_LINK_SECRET (or CRON_SECRET) is not set')
  return s
}

export function jobToken(bookingId: string): string {
  return createHmac('sha256', secret()).update(`job:${bookingId}`).digest('base64url').slice(0, 32)
}

export function verifyJobToken(bookingId: string, token: string | null | undefined): boolean {
  if (!token) return false
  const expected = Buffer.from(jobToken(bookingId))
  const given = Buffer.from(String(token))
  return expected.length === given.length && timingSafeEqual(expected, given)
}

export function jobUrl(bookingId: string): string {
  return `${siteConfig.business.siteUrl}/job/${bookingId}?t=${jobToken(bookingId)}`
}

/** Signed opt-out link for follow-up and marketing emails. */
export function optOutToken(email: string): string {
  return createHmac('sha256', secret()).update(`optout:${email.toLowerCase()}`).digest('base64url').slice(0, 32)
}

export function verifyOptOutToken(email: string, token: string | null | undefined): boolean {
  if (!token) return false
  const a = Buffer.from(optOutToken(email))
  const b = Buffer.from(String(token))
  return a.length === b.length && timingSafeEqual(a, b)
}

export function optOutUrl(email: string): string {
  const e = encodeURIComponent(email.toLowerCase())
  return `${siteConfig.business.siteUrl}/api/unsubscribe?e=${e}&t=${optOutToken(email)}`
}
