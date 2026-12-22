import type { Metadata } from 'next'
import { siteConfig } from '@config/site.config'
import { pageMetadata } from '@/lib/seo'

// The refer page is a client component, so its metadata lives here.
export const metadata: Metadata = pageMetadata({
  title:       `Refer a Friend | ${siteConfig.business.name}`,
  description: `Share ${siteConfig.business.name} with a friend: they get $${siteConfig.marketing.referral.giveAmount} off their first clean and you get $${siteConfig.marketing.referral.getAmount} off your next booking.`,
  path:        '/refer',
})

export default function ReferLayout({ children }: { children: React.ReactNode }) {
  return children
}
