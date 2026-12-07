'use server'

import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { sendLeadSMS } from '@/lib/sms'
import { sendLeadNotificationToAdmin } from '@/lib/email'

export interface CleanerApplicationInput {
  name: string
  email: string
  phone: string
  areas: string[]
  experience: string
  ownClients: string
  hasCar: boolean
  hasSupplies: boolean
  availability: string[]
  languages: string
  heardFrom: string
  note: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const digits = (s: string) => s.replace(/[^0-9]/g, '')
const clip = (s: string, n = 600) => (s ?? '').toString().trim().slice(0, n)
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * Cleaner applications are stored in the existing `leads` table with
 * source 'cleaner_application', so they show up in /admin/leads and trigger
 * the same email + SMS alerts as customer leads. No schema change needed.
 */
export async function submitCleanerApplication(
  input: CleanerApplicationInput,
): Promise<{ ok: boolean; error?: string }> {
  const name = clip(input.name, 120)
  const email = clip(input.email, 200).toLowerCase()
  const phone = clip(input.phone, 40)

  if (name.length < 2) return { ok: false, error: 'Please enter your name.' }
  if (!EMAIL_RE.test(email)) return { ok: false, error: 'Please enter a valid email address.' }
  if (digits(phone).length < 10) return { ok: false, error: 'Please enter a valid phone number.' }

  const lines = [
    `CLEANER APPLICATION`,
    `Areas: ${(input.areas ?? []).map(a => clip(a, 60)).join(', ') || 'not given'}`,
    `Experience cleaning homes: ${clip(input.experience, 60) || 'not given'}`,
    `Has own clients now: ${clip(input.ownClients, 60) || 'not given'}`,
    `Own car: ${input.hasCar ? 'yes' : 'no'} | Own supplies: ${input.hasSupplies ? 'yes' : 'no'}`,
    `Available: ${(input.availability ?? []).map(a => clip(a, 30)).join(', ') || 'not given'}`,
    `Languages: ${clip(input.languages, 120) || 'not given'}`,
    `Heard about us: ${clip(input.heardFrom, 120) || 'not given'}`,
    input.note ? `Note: ${clip(input.note, 1200)}` : '',
  ].filter(Boolean)

  const { error } = await getSupabaseAdmin().from('leads').insert({
    name,
    email,
    phone,
    service_type: 'Cleaner application',
    message: lines.join('\n'),
    preferred_contact: 'phone',
    source: 'cleaner_application',
  })
  if (error) {
    console.error('submitCleanerApplication: insert failed', error)
    return { ok: false, error: 'Something went wrong. Please try again, or text us.' }
  }

  await Promise.allSettled([
    sendLeadSMS({ name, email, phone, serviceType: 'Cleaner application', preferredContact: 'phone' }),
    sendLeadNotificationToAdmin({
      name: esc(name),
      email: esc(email),
      phone: esc(phone),
      serviceType: 'Cleaner application',
      message: lines.map(esc).join('<br>'),
      preferredContact: 'phone',
    }),
  ])

  return { ok: true }
}
