import Link from 'next/link'
import Image from 'next/image'
import type { ServicePage } from '@config/content/services'
import { siteConfig } from '@config/site.config'
import { SiteHeader, SiteFooter, serviceName } from '@/components/SiteChrome'
import { jsonLd, faqSchema, breadcrumbSchema, BUSINESS_ID } from '@/lib/seo'
import kitchenWhite from '../../public/images/kitchen-white.jpg'
import livingWarm from '../../public/images/living-warm.jpg'
import bedroomHotel from '../../public/images/bedroom-hotel.jpg'
import bathMarble from '../../public/images/bath-marble.jpg'
import bedroomTufted from '../../public/images/bedroom-tufted.jpg'
import bathWhite from '../../public/images/bath-white.jpg'
import livingDog from '../../public/images/living-dog.jpg'
import homeDusk from '../../public/images/home-dusk.jpg'

// Licensed stock interiors used as atmosphere only, under a near-opaque overlay.
const HERO_IMAGES = {
  'living-warm': livingWarm, 'bedroom-hotel': bedroomHotel, 'bath-marble': bathMarble,
  'kitchen-white': kitchenWhite, 'bedroom-tufted': bedroomTufted, 'bath-white': bathWhite,
  'living-dog': livingDog, 'home-dusk': homeDusk,
} as const

const { business, copy } = siteConfig

const SCHEMA_ORG = (page: ServicePage) =>
  jsonLd([
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: serviceName(page.seoTitle),
      serviceType: serviceName(page.seoTitle),
      description: page.seoDescription,
      url: `${business.siteUrl}/${page.slug}`,
      provider: { '@id': BUSINESS_ID },
      areaServed: { '@type': 'City', name: business.city, addressRegion: business.state },
    },
    faqSchema(page.faq),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: serviceName(page.seoTitle), path: `/${page.slug}` },
    ]),
  ])

export default function ServiceLandingPage({ page }: { page: ServicePage }) {
  // Quote-only services send every main button to the quote form, so nobody
  // books them through the flat-rate tool.
  const ctaHref = page.ctaHref ?? '/book'
  const quoteOnly = ctaHref === '/quote'
  return (
    <div className="min-h-screen flex flex-col bg-cream font-[family-name:var(--font-body)]">

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: SCHEMA_ORG(page) }}
      />

      <SiteHeader />

      {/* Hero */}
      <div className="relative px-6 py-16 md:py-24 overflow-hidden">
        {/* Decorative: sits under a near-opaque navy overlay, so empty alt. */}
        <Image
          src={HERO_IMAGES[page.heroImage ?? 'kitchen-white']}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, color-mix(in srgb, var(--color-navy) 95%, transparent) 0%, color-mix(in srgb, var(--color-navy-deep) 92%, transparent) 100%)' }}
        />
        <div className="relative z-10 max-w-4xl mx-auto">
          {page.badge && (
            <div className="inline-flex items-center gap-2 bg-sage/20 border border-sage/30 text-sage text-xs px-3 py-1 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-sage block" />
              {page.badge}
            </div>
          )}
          <h1 className="font-[family-name:var(--font-display)] text-white text-4xl md:text-5xl leading-tight mb-4">
            {page.hero.headline}
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-xl mb-8">
            {page.hero.subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md bg-sage text-navy font-semibold text-sm hover:bg-sage-soft transition-colors"
            >
              {page.cta.button}
            </Link>
            {!quoteOnly && (
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md border border-white/20 text-white text-sm hover:bg-white/10 transition-colors"
              >
                Get a free quote
              </Link>
            )}
          </div>
          <a
            href={`tel:${business.phone}`}
            className="inline-block mt-4 text-white/50 hover:text-white text-sm transition-colors"
          >
            Or call {business.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Trust bar */}
      <div className="border-b border-cream-deep bg-white/50 px-6 py-4">
        <div className="max-w-4xl mx-auto flex flex-wrap gap-6 items-center justify-center md:justify-start text-mist text-xs">
          {copy.trustBadges.filter(badge => !(quoteOnly && badge.startsWith('Flat price'))).map(badge => (
            <span key={badge} className="flex items-center gap-2">
              <span className="text-sage">✓</span> {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {page.features.map(f => (
            <div key={f.title} className="flex flex-col gap-2">
              <h3 className="font-[family-name:var(--font-display)] text-navy text-lg">{f.title}</h3>
              <p className="text-ink-soft text-sm leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="bg-navy px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-sage mb-3">Pricing</p>
          <h2 className="font-[family-name:var(--font-display)] text-white text-3xl mb-2">
            {quoteOnly ? 'Starting prices, confirmed by quote.' : 'Flat-rate. No surprises.'}
          </h2>
          <p className="text-white/50 text-sm mb-10">
            {quoteOnly
              ? 'Starting prices by home size. Your exact price comes back with your quote.'
              : 'You see the exact price before you book. It doesn\u2019t change.'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {page.pricing.map(p => (
              <div key={p.label} className="bg-white/5 border border-white/10 rounded-lg p-5">
                <p className="text-white/60 text-sm mb-1">{p.label}</p>
                <p className="font-[family-name:var(--font-display)] text-white text-2xl">{p.price}</p>
                {p.note && <p className="text-sage text-xs mt-1">{p.note}</p>}
              </div>
            ))}
          </div>
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-md bg-sage text-navy font-semibold text-sm hover:bg-sage-soft transition-colors"
          >
            {page.cta.button}
          </Link>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <p className="text-xs uppercase tracking-widest text-mist mb-3">Questions</p>
        <h2 className="font-[family-name:var(--font-display)] text-navy text-3xl mb-10">
          Frequently asked
        </h2>
        <div className="flex flex-col divide-y divide-cream-deep">
          {page.faq.map(item => (
            <div key={item.q} className="py-6">
              <p className="font-[family-name:var(--font-display)] text-navy text-base mb-2">{item.q}</p>
              <p className="text-ink-soft text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA block */}
      <div className="bg-cream border-t border-cream-deep px-6 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-display)] text-navy text-3xl mb-3">
            {page.cta.headline}
          </h2>
          <p className="text-ink-soft text-sm mb-8">{page.cta.sub}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center px-8 py-4 rounded-md bg-sage text-navy font-semibold text-sm hover:bg-sage-soft transition-colors"
            >
              {page.cta.button}
            </Link>
            <a
              href={`mailto:${business.email}`}
              className="inline-flex items-center justify-center px-8 py-4 rounded-md border border-cream-deep text-ink text-sm hover:bg-cream-deep/50 transition-colors"
            >
              Email us a question
            </a>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  )
}
