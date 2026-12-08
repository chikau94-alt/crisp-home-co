import { siteConfig } from '@config/site.config'
import { NEIGHBORHOODS } from '@config/content/areas'
import { BLOG_POSTS } from '@config/content/blog'
import { NAV_SERVICES, serviceName } from '@/components/SiteChrome'

export const dynamic = 'force-static'

/**
 * llms.txt: a plain-text summary for AI assistants and answer engines.
 * Generated from config so prices and pages never drift from the live site.
 */
export function GET() {
  const { business, services } = siteConfig
  const addonPricing = services.addonPricing
  const url = business.siteUrl
  const rates = services.sizeBands
    .map(b => `- ${b.label}: first or one-time clean $${b.rates.onetime}; bi-weekly $${b.rates.biweekly} per visit; weekly $${b.rates.weekly} per visit`)
    .join('\n')

  const body = `# ${business.name}

> Premium flat-rate residential house cleaning in ${business.serviceAreaLabel}. Customers see their exact price online and book in about two minutes; no hourly billing and no in-home estimate.

## Key facts
- Service area: ${business.city} and the Salt Lake valley, including ${NEIGHBORHOODS.map(n => n.name).join(', ')}
- Pricing is flat-rate by home size and visit frequency, never by the hour
- Every new customer's first visit is a deep clean, charged at the one-time rate
- Arrival is within a 2-hour window the customer chooses
- Guarantee: if any room is not right, Crisp re-cleans it free within 48 hours; if it is still not right, that clean is free
- Every first clean includes the inside of the oven and fridge free
- A photo report (room-by-room photos) is sent after every clean
- Recurring plans are a membership: the same cleaner whenever possible, price locked for 12 months, one rotating detail task each visit
- Rates include up to ${addonPricing.includedBathrooms} full bathrooms; each extra bathroom is $${addonPricing.extraBathroom} per visit
- Homes over 4,500 sq ft get a custom quote
- Contact: ${business.phoneDisplay}, ${business.email}

## Prices (USD)
${rates}
- Monthly visits are priced at the one-time rate
- Add-ons: pets +$${addonPricing.pets}; heavy or extra dirty +${Math.round(addonPricing.heavyDirtyPct * 100)}%; inside oven and inside fridge free on the first clean, then $${addonPricing.oven} each; interior windows $${addonPricing.windowPerUnit} each; laundry $${addonPricing.laundryPerLoad} per load

## Pages
- [Book and see your price](${url}/book)
- [Custom quote](${url}/quote)
${NAV_SERVICES.map(s => `- [${serviceName(s.seoTitle)}](${url}/${s.slug})`).join('\n')}

## Neighborhoods
${NEIGHBORHOODS.map(n => `- [${n.name}](${url}/${n.slug})`).join('\n')}

## Guides
${BLOG_POSTS.map(p => `- [${p.title}](${url}/blog/${p.slug})`).join('\n')}
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
