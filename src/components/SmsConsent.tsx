import Link from 'next/link'
import { siteConfig } from '@config/site.config'

/** Shown under every phone field. Required wording for SMS (A2P 10DLC) registration. */
export default function SmsConsent({ purpose = 'your booking or request' }: { purpose?: string }) {
  return (
    <p className="text-xs text-ink-soft leading-relaxed mt-1.5">
      By entering your phone number, you agree to receive text messages from {siteConfig.business.name} about {purpose}.
      Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help.{' '}
      <Link href="/sms-terms" className="underline">Text terms</Link> and{' '}
      <Link href="/privacy" className="underline">Privacy Policy</Link>.
    </p>
  )
}
