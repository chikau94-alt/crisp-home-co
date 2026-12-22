import { siteConfig } from '@config/site.config'
import { NEIGHBORHOODS } from '@config/content/areas'

const { business, services, seo } = siteConfig

/** Serialize JSON-LD safely for a <script> tag (escapes `<`, per Next.js guidance). */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export const BUSINESS_ID = `${business.siteUrl}/#business`

/**
 * Site-wide business entity. Service-area business: no street address is
 * published, so areaServed carries the cities and neighborhoods instead.
 * Offers come straight from the rate card, so prices here can never drift
 * from what the booking flow charges.
 */
export function localBusinessSchema() {
  const offers = services.sizeBands.flatMap(band => [
    {
      '@type': 'Offer',
      name: `One-time or first clean (deep clean), ${band.label}`,
      price: band.rates.onetime,
      priceCurrency: 'USD',
    },
    {
      '@type': 'Offer',
      name: `Bi-weekly cleaning, ${band.label}`,
      price: band.rates.biweekly,
      priceCurrency: 'USD',
    },
    {
      '@type': 'Offer',
      name: `Weekly cleaning, ${band.label}`,
      price: band.rates.weekly,
      priceCurrency: 'USD',
    },
  ])

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: business.name,
    slogan: business.tagline,
    url: business.siteUrl,
    telephone: business.phone,
    email: business.email,
    image: `${business.siteUrl}/opengraph-image`,
    logo: `${business.siteUrl}/apple-icon`,
    priceRange: '$$$',
    ...(seo.sameAs.length ? { sameAs: [...seo.sameAs] } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: business.city,
      addressRegion: business.state,
      addressCountry: 'US',
    },
    areaServed: [
      { '@type': 'City', name: business.city },
      ...NEIGHBORHOODS.map(n => ({ '@type': 'Place', name: `${n.name}, ${business.state}` })),
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Flat-rate residential cleaning',
      itemListElement: offers,
    },
  }
}

export function faqSchema(faq: readonly { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${business.siteUrl}${item.path}`,
    })),
  }
}

/**
 * Full per-page metadata: title, description, canonical, Open Graph and
 * Twitter tags. Use it on every public route so a shared link shows that
 * page's own title, description, URL and share image (a page that sets only
 * part of openGraph otherwise loses the inherited image).
 */
export function pageMetadata(opts: {
  title:          string
  description:    string
  path:           string // '/join', '/blog/some-post', '' for home
  type?:          'website' | 'article'
  publishedTime?: string
}): import('next').Metadata {
  const url = `${business.siteUrl}${opts.path}`
  const image = { url: '/opengraph-image', width: 1200, height: 630, alt: opts.title }
  return {
    title:       { absolute: opts.title },
    description: opts.description,
    alternates:  { canonical: url },
    openGraph: {
      type:        opts.type ?? 'website',
      locale:      business.locale,
      url,
      siteName:    business.name,
      title:       opts.title,
      description: opts.description,
      images:      [image],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
    },
    twitter: {
      card:        'summary_large_image',
      title:       opts.title,
      description: opts.description,
      images:      ['/opengraph-image'],
    },
  }
}

/** For private pages (admin, a customer's booking, a personal referral link). */
export const NOINDEX = { robots: { index: false, follow: false } } as const
