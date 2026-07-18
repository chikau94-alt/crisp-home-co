/**
 * Checks every required environment variable is set, and fails with one
 * clear, complete list instead of a cryptic crash deep in some unrelated
 * file the first time a customer tries to book. Runs once when the server
 * starts (wired up in src/instrumentation.ts) — never during `next build`.
 */
const REQUIRED_ENV_VARS: { key: string; why: string }[] = [
  { key: 'NEXT_PUBLIC_SUPABASE_URL',            why: 'Supabase project URL — database connection' },
  { key: 'NEXT_PUBLIC_SUPABASE_ANON_KEY',       why: 'Supabase public key — used by the browser' },
  { key: 'SUPABASE_SERVICE_ROLE_KEY',           why: 'Supabase admin key — used by the server only' },
  { key: 'STRIPE_SECRET_KEY',                   why: 'Stripe secret key — required to charge cards' },
  { key: 'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY',  why: 'Stripe public key — used by the booking form' },
  { key: 'STRIPE_WEBHOOK_SECRET',               why: 'Verifies payment notifications really came from Stripe' },
  { key: 'RESEND_API_KEY',                      why: 'Sends booking confirmation and reminder emails' },
  { key: 'ADMIN_EMAIL',                         why: 'Where new-booking alerts go, and who can log into /admin' },
  { key: 'ADMIN_PHONE',                         why: 'Where new-booking text alerts are sent' },
  { key: 'TWILIO_ACCOUNT_SID',                  why: 'Sends SMS notifications for new bookings' },
  { key: 'TWILIO_AUTH_TOKEN',                   why: 'Sends SMS notifications for new bookings' },
  { key: 'TWILIO_FROM_NUMBER',                  why: 'The phone number SMS notifications are sent from' },
  { key: 'CRON_SECRET',                         why: 'Protects the scheduled review/reminder email jobs' },
]

export function validateEnv(): void {
  const missing = REQUIRED_ENV_VARS.filter(({ key }) => !process.env[key])

  if (missing.length === 0) return

  const lines = missing.map(({ key, why }) => `  - ${key}\n      ${why}`)

  throw new Error(
    `\n\nThe app can't start — ${missing.length} required environment variable${missing.length > 1 ? 's are' : ' is'} missing:\n\n` +
    lines.join('\n\n') +
    `\n\nSet ${missing.length > 1 ? 'these' : 'this'} in .env.local (development) or your Vercel project's ` +
    `Environment Variables (production), then restart. See .env.example for the full list with setup notes.\n`
  )
}
