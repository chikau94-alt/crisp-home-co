/**
 * ONE-TIME SETUP for a new client's Stripe account.
 *
 * This app never creates Stripe "Products" or "Prices" — every booking is
 * priced live from config/site.config.ts and charged as a custom amount. So
 * there is nothing to create in Stripe's catalog. What this script actually
 * does:
 *
 *   1. Checks the client's Stripe secret key is valid and live
 *   2. Creates the webhook endpoint Stripe needs to notify this app about
 *      payments (so booking confirmations, SMS, and emails fire automatically)
 *   3. Prints the webhook signing secret for you to paste into Vercel
 *
 * Usage:
 *   npm run setup-stripe -- https://theirdomain.com
 *
 * Requires STRIPE_SECRET_KEY to be set (reads it from .env.local if present).
 */
import { readFileSync, existsSync } from 'node:fs'
import Stripe from 'stripe'

function loadEnvLocal() {
  const path = new URL('../.env.local', import.meta.url)
  if (!existsSync(path)) return
  for (const line of readFileSync(path, 'utf-8').split('\n')) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/)
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2]
  }
}
loadEnvLocal()

const siteUrl = process.argv[2]

if (!siteUrl) {
  console.error('Missing site URL.')
  console.error('Usage: npm run setup-stripe -- https://theirdomain.com')
  process.exit(1)
}

const secretKey = process.env.STRIPE_SECRET_KEY

if (!secretKey) {
  console.error('Missing STRIPE_SECRET_KEY.')
  console.error('Set it in .env.local (the client\'s Stripe secret key) and try again.')
  process.exit(1)
}

const isLiveKey = secretKey.startsWith('sk_live_')
const stripe = new Stripe(secretKey, { apiVersion: '2026-05-27.dahlia' })

async function main() {
  console.log(`Checking Stripe account (${isLiveKey ? 'LIVE mode' : 'TEST mode'})...`)

  // Step 1: confirm the key actually works (balance.retrieve needs no params
  // and succeeds for any valid key, unlike accounts.retrieve which needs a
  // Connect account id)
  await stripe.balance.retrieve()
  console.log('  Key is valid — connected successfully.')

  if (!isLiveKey) {
    console.log('')
    console.log('WARNING: This is a TEST key. No real payments will be collected.')
    console.log('Switch to the live secret key before going live for a real client.')
  }

  // Step 2: create the webhook endpoint
  const webhookUrl = `${siteUrl.replace(/\/$/, '')}/api/webhooks/stripe`
  console.log('')
  console.log(`Creating webhook endpoint: ${webhookUrl}`)

  const endpoint = await stripe.webhookEndpoints.create({
    url: webhookUrl,
    enabled_events: [
      'payment_intent.succeeded',
      'payment_intent.payment_failed',
    ],
  })

  console.log('')
  console.log('Done! One thing left to do by hand:')
  console.log('')
  console.log('  Add this to the client\'s environment variables (Vercel > Settings > Environment Variables):')
  console.log('')
  console.log(`    STRIPE_WEBHOOK_SECRET=${endpoint.secret}`)
  console.log('')
  console.log('  This secret is only shown once — copy it now.')
}

main().catch(err => {
  console.error('')
  console.error('Something went wrong:', err.message)
  if (err.message?.includes('Invalid API Key')) {
    console.error('Double-check STRIPE_SECRET_KEY is the client\'s actual secret key, not a placeholder.')
  }
  process.exit(1)
})
