import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import LegalPage from '@/components/LegalPage'
import { siteConfig } from '@config/site.config'

const B = siteConfig.business

export const metadata: Metadata = pageMetadata({
  title:       `Privacy Policy | ${B.name}`,
  description: `How ${B.name} collects, uses and protects your information, including phone numbers and text messages.`,
  path:        '/privacy',
})

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 16, 2026">
      <p>
        {B.name} (&ldquo;Crisp,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) provides residential cleaning in the Salt Lake
        City area. This policy explains what we collect when you use {B.siteUrl.replace('https://', '')}, book a clean,
        request a quote, apply to clean with us, call or text us, and how we use it.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Contact details you give us: name, email address, phone number and service address.</li>
        <li>Booking details: home size, number of bathrooms, add-ons, dates, arrival windows and notes you add.</li>
        <li>Payment information, which is handled by our payment processor, Stripe. We do not store full card numbers.</li>
        <li>Photos of finished rooms taken by your cleaner for your photo report.</li>
        <li>Messages and calls with us, including texts sent to or from our business number.</li>
        <li>If you apply to clean with us: your experience, availability, areas and contact details.</li>
        <li>Basic website usage data collected through cookies and similar tools (see below).</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To schedule, perform, charge for and follow up on your cleans, including photo reports and our re-clean guarantee.</li>
        <li>To answer your questions and send booking confirmations, reminders and service updates by email or text.</li>
        <li>To send a small number of follow-up emails about a quote or a booking you started. Every one has a link to stop them.</li>
        <li>To review cleaner applications and coordinate jobs with the cleaners we work with.</li>
        <li>To run, secure and improve our website and measure our advertising.</li>
      </ul>

      <h2>Text messages (SMS)</h2>
      <p>
        If you give us your mobile number or text us, we may text you about your booking, quote or inquiry, or, if you
        clean with us, about jobs. Message frequency varies. Message and data rates may apply. Reply STOP to opt out at
        any time and HELP for help. See our <Link href="/sms-terms">Text Message Terms</Link>.
      </p>
      <p>
        <strong>
          No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.
          Text messaging originator opt-in data and consent are excluded from every category of sharing described in this
          policy and will not be shared with any third parties.
        </strong>
      </p>

      <h2>Who we share information with</h2>
      <p>We do not sell your personal information. We share it only as needed to run the service:</p>
      <ul>
        <li>The cleaner assigned to your home receives your first name, service address, access notes and job details.</li>
        <li>Service providers that operate parts of our business for us: Stripe (payments), Supabase (database and photo storage), Vercel (website hosting), Resend (email) and Twilio (calls and texts). They may use the information only to provide their service to us.</li>
        <li>When required by law, or to protect the safety of our customers, cleaners or business.</li>
      </ul>

      <h2>Cookies and analytics</h2>
      <p>
        Our website may use cookies from Google Analytics, Google Ads and Meta to understand how the site is used and
        measure our ads. You can block or delete cookies in your browser settings, and you can opt out of Google
        Analytics with Google&apos;s browser add-on.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep booking and payment records as long as needed for our services and for tax and legal purposes. Photo
        reports and applications are kept while they are useful for service or quality, and you can ask us to delete
        them sooner.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>Stop follow-up emails with the link in any of them, and stop texts by replying STOP.</li>
        <li>Ask to see, correct or delete your information by emailing <a href={`mailto:${B.email}`}>{B.email}</a>.</li>
      </ul>

      <h2>Children</h2>
      <p>Our services are for adults. We do not knowingly collect information from children under 13.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we will post the new version here with a new date.</p>

      <h2>Contact</h2>
      <p>
        {B.name}, {B.mailingAddress ?? 'Salt Lake City, Utah'}. Email <a href={`mailto:${B.email}`}>{B.email}</a> or call{' '}
        <a href={`tel:${B.phone}`}>{B.phoneDisplay}</a>.
      </p>
    </LegalPage>
  )
}
