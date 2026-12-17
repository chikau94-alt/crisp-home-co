import Link from 'next/link'
import { siteConfig } from '@config/site.config'
import { NEIGHBORHOODS } from '@config/content/areas'
import { SERVICE_PAGES } from '@config/content/services'

const { business, branding } = siteConfig

/** Short display name for a service page, e.g. "Deep Cleaning Service Salt Lake City | …" → "Deep Cleaning Service". */
export function serviceName(seoTitle: string): string {
  return seoTitle.split(/ Salt Lake City| SLC| \| | — /)[0].trim()
}

// "Near me" is a search phrase, not a service; keep it out of navigation lists.
export const NAV_SERVICES = SERVICE_PAGES.filter(s => s.slug !== 'house-cleaning-near-me')

const NAV_LINKS = [
  { href: '/#pricing', label: 'Pricing' },
  { href: '/#services', label: 'Services' },
  { href: '/#areas', label: 'Areas' },
  { href: '/blog', label: 'Guides' },
]

/**
 * Site header. `overlay` sits transparently on top of a dark hero (homepage);
 * `solid` is a navy bar for every other page.
 */
export function SiteHeader({ variant = 'solid' }: { variant?: 'overlay' | 'solid' }) {
  const shell =
    variant === 'overlay'
      ? 'absolute top-0 left-0 right-0 z-30'
      : 'relative bg-navy-deep'
  return (
    <header className={`${shell} px-5 md:px-8 py-4 md:py-5`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-6">
        <Link href="/" className="font-[family-name:var(--font-display)] text-white text-xl tracking-tight shrink-0">
          {branding.logo.text}
        </Link>
        <nav aria-label="Main" className="hidden md:flex items-center gap-7 text-sm">
          {NAV_LINKS.map(l => (
            <Link key={l.href} href={l.href} className="text-white/70 hover:text-white transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a href={`tel:${business.phone}`} className="hidden lg:inline text-sm text-white/70 hover:text-white transition-colors">
            {business.phoneDisplay}
          </a>
          <Link
            href="/book"
            className="text-sm font-semibold bg-sage text-navy px-4 py-2.5 rounded-md hover:bg-sage-soft transition-colors"
          >
            See my price
          </Link>
        </div>
      </div>
    </header>
  )
}

/** Full link footer: every service and neighborhood page is reachable from every page. */
export function SiteFooter() {
  return (
    <footer className="mt-auto bg-navy-deep text-white/70 px-5 md:px-8 pt-16 pb-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10">
          <div className="col-span-2 md:col-span-4 flex flex-col gap-4">
            <Link href="/" className="font-[family-name:var(--font-display)] text-white text-2xl tracking-tight">
              {branding.logo.text}
            </Link>
            <p className="font-[family-name:var(--font-display)] italic text-sage-soft">{business.tagline}</p>
            <p className="text-sm leading-relaxed max-w-xs">
              Flat-rate residential cleaning across the Salt Lake valley. Your exact price before you book, a photo
              report after every clean, and a re-clean guarantee: still not right, the clean is free.
            </p>
            <div className="flex flex-col gap-1 text-sm">
              <a href={`tel:${business.phone}`} className="hover:text-white transition-colors">{business.phoneDisplay}</a>
              <a href={`mailto:${business.email}`} className="hover:text-white transition-colors">{business.email}</a>
              <span>{business.serviceAreaLabel}</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-white text-sm font-medium mb-4">Services</p>
            <ul className="flex flex-col gap-2 text-sm">
              {NAV_SERVICES.map(s => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`} className="hover:text-white transition-colors">{serviceName(s.seoTitle)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-white text-sm font-medium mb-4">Neighborhoods</p>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {NEIGHBORHOODS.map(n => (
                <li key={n.slug}>
                  <Link href={`/${n.slug}`} className="hover:text-white transition-colors">{n.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-white text-sm font-medium mb-4">Company</p>
            <ul className="flex flex-col gap-2 text-sm">
              <li><Link href="/#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/book" className="hover:text-white transition-colors">Book a clean</Link></li>
              <li><Link href="/quote" className="hover:text-white transition-colors">Custom quote</Link></li>
              <li><Link href="/refer" className="hover:text-white transition-colors">Refer a friend</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Cleaning guides</Link></li>
              <li><Link href="/join" className="hover:text-white transition-colors">Clean with Crisp</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-2 justify-between text-xs text-white/40">
          <p>© {new Date().getFullYear()} {business.name} All rights reserved.</p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/sms-terms" className="hover:text-white transition-colors">Text terms</Link>
            <span>Fully insured, serving {business.serviceAreaLabel}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
