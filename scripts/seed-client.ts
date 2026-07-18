/**
 * Seeds a brand-new client's Supabase project from config/site.config.ts +
 * config/content/areas.ts. Safe to re-run — every insert is an upsert.
 *
 * Usage:
 *   npm run seed-client
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to be set
 * (reads them from .env.local automatically if present).
 */
import { readFileSync, existsSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'
import { siteConfig } from '../config/site.config'
import { NEIGHBORHOOD_SLUGS } from '../config/content/areas'

// ── Load .env.local without adding a new dependency ──────────────────────────
function loadEnvLocal() {
  const path = new URL('../.env.local', import.meta.url)
  if (!existsSync(path)) return
  for (const line of readFileSync(path, 'utf-8').split('\n')) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/)
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2]
  }
}
loadEnvLocal()

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SERVICE_KEY  = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.')
  console.error('Set them in .env.local (or your shell) and try again.')
  process.exit(1)
}

const db = createClient(SUPABASE_URL, SERVICE_KEY)

async function main() {
  console.log(`Seeding Supabase project for ${siteConfig.business.name}...`)

  const { areaOffer } = siteConfig.marketing

  if (!areaOffer.enabled) {
    console.log('marketing.areaOffer.enabled is false — skipping area campaigns and promo codes.')
  } else if (NEIGHBORHOOD_SLUGS.length === 0) {
    console.log('No areas found in config/content/areas.ts — nothing to seed.')
  } else {
    // One neighborhood_campaigns row per area, tracking the scarcity counter.
    const campaignRows = NEIGHBORHOOD_SLUGS.map(slug => ({
      slug,
      slots_remaining: areaOffer.defaultSlots,
    }))
    const { error: campaignErr } = await db
      .from('neighborhood_campaigns')
      .upsert(campaignRows, { onConflict: 'slug', ignoreDuplicates: true })
    if (campaignErr) throw new Error('neighborhood_campaigns seed failed: ' + campaignErr.message)
    console.log(`  neighborhood_campaigns: ${campaignRows.length} area(s) seeded`)

    // One intro promo code per area, e.g. SUGARHOUSE30 for a 30% offer.
    const promoRows = NEIGHBORHOOD_SLUGS.map(slug => ({
      code:             slug.split('-').map(w => w.toUpperCase()).join('') + String(areaOffer.percent),
      discount_percent: areaOffer.percent,
      flat_discount:    0,
      active:           true,
    }))
    const { error: promoErr } = await db
      .from('promo_codes')
      .upsert(promoRows, { onConflict: 'code', ignoreDuplicates: true })
    if (promoErr) throw new Error('promo_codes seed failed: ' + promoErr.message)
    console.log(`  promo_codes: ${promoRows.length} area code(s) seeded`)
  }

  console.log('Done. Testimonials start empty — add real ones as they come in.')
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
