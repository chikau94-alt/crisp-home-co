import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import LegalPage from '@/components/LegalPage'
import { siteConfig } from '@config/site.config'

const B = siteConfig.business

export const metadata: Metadata = pageMetadata({
  title:       `Text Message Terms | ${B.name}`,
  description: `Terms for text messages from ${B.name}: what we send, how often, and how to stop.`,
  path:        '/sms-terms',
})

export default function SmsTermsPage() {
  return (
    <LegalPage title="Text Message Terms" updated="December 16, 2026">
      <h2>The program</h2>
      <p>
        {B.name} sends text messages from {B.phoneDisplay} to customers, people who ask us for a quote or call us,
        and cleaners who work with us. Messages are about your booking, quote, inquiry or a missed call (for customers),
        or about job offers and assignments (for cleaners), plus replies to messages you send us. We do not send
        marketing texts.
      </p>

      <h2>How you opt in</h2>
      <p>
        You agree to receive these texts when you enter your mobile number on our booking, quote or cleaner application
        forms, where this is stated next to the phone field, or when you call or text our number. Agreeing to texts is
        not a condition of any purchase.
      </p>

      <h2>Frequency and cost</h2>
      <p>Message frequency varies with your bookings and conversations. Message and data rates may apply.</p>

      <h2>Stopping and help</h2>
      <p>
        Reply <strong>STOP</strong> at any time to stop receiving texts. You will get one message confirming you are
        unsubscribed. Reply <strong>HELP</strong> for help, or contact us at <a href={`mailto:${B.email}`}>{B.email}</a>{' '}
        or <a href={`tel:${B.phone}`}>{B.phoneDisplay}</a>.
      </p>

      <h2>Carriers</h2>
      <p>Mobile carriers are not liable for delayed or undelivered messages.</p>

      <h2>Privacy</h2>
      <p>
        No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.
        See our <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  )
}
