import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getNeighborhood, NEIGHBORHOOD_SLUGS, AREA_PAGE_COPY } from '@config/content/areas'
import { getServicePage, SERVICE_SLUGS } from '@config/content/services'
import { AREA_DETAILS } from '@config/content/areaDetails'
import { getBlogPost } from '@config/content/blog'
import { siteConfig } from '@config/site.config'
import ServiceLandingPage from '@/components/ServiceLandingPage'
import { SiteHeader, SiteFooter } from '@/components/SiteChrome'
import { jsonLd, breadcrumbSchema, BUSINESS_ID, pageMetadata } from '@/lib/seo'

export const revalidate = 60

const { business, marketing, services } = siteConfig

interface Props { params: Promise<{ slug: string }> }

// One dynamic route serves both service landing pages and area landing pages.
export async function generateStaticParams() {
  return [...SERVICE_SLUGS, ...NEIGHBORHOOD_SLUGS].map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params

  const service = getServicePage(slug)
  if (service) {
    return pageMetadata({ title: service.seoTitle, description: service.seoDescription, path: `/${slug}` })
  }

  const n = getNeighborhood(slug)
  if (!n) return {}
  return pageMetadata({ title: n.seoTitle, description: n.seoDescription, path: `/${slug}` })
}

/** Render `*word*` markers as italics. */
function renderEm(text: string) {
  return text.split('*').map((part, i) =>
    i % 2 === 1 ? <em key={i}>{part}</em> : <span key={i}>{part}</span>
  )
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params

  const service = getServicePage(slug)
  if (service) return <ServiceLandingPage page={service} />

  const n = getNeighborhood(slug)
  if (!n) notFound()

  // No countdowns or "slots left" here: scarcity and expiry claims must be
  // real, and a rolling 30-day "expires" date never actually expires.

  const referral = marketing.referral
  const detail = AREA_DETAILS[n.slug]
  const nearby = (detail?.nearby ?? []).map(s => getNeighborhood(s)).filter(x => x !== undefined)
  const guides = (detail?.guides ?? []).map(s => getBlogPost(s)).filter(x => x !== undefined)

  return (
    <div className="min-h-screen flex flex-col bg-cream font-[family-name:var(--font-body)]">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd([
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: `House cleaning in ${n.name}`,
            serviceType: 'Residential cleaning',
            provider: { '@id': BUSINESS_ID },
            areaServed: { '@type': 'Place', name: `${n.name}, ${business.state}` },
            url: `${business.siteUrl}/${n.slug}`,
          },
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: n.name, path: `/${n.slug}` }]),
        ]) }}
      />

      <SiteHeader />

      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, var(--color-navy) 0%, var(--color-navy-deep) 100%)' }} className="px-6 py-20 md:py-28 text-center">
        <p className="text-sage-soft text-sm tracking-widest uppercase mb-4">Now serving {n.name}</p>
        <h1 className="font-[family-name:var(--font-display)] text-white text-4xl md:text-6xl font-normal leading-tight mb-6 max-w-3xl mx-auto">
          {n.headline.split(n.name).map((part, i, arr) => (
            i < arr.length - 1
              ? <span key={i}>{part}<em>{n.name}</em></span>
              : <span key={i}>{part}</span>
          ))}
        </h1>
        <p className="text-sage-soft/80 text-lg md:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
          {n.subheadline}
        </p>

        <Link
          href="/book"
          className="inline-block mt-8 bg-sage text-navy font-bold text-lg px-10 py-4 rounded-lg hover:bg-sage-soft transition-colors shadow-lg"
        >
          Book my clean →
        </Link>
      </section>


      {/* Local copy: unique per area */}
      {detail && (
        <section className="max-w-3xl mx-auto px-6 pt-14">
          <h2 className="font-[family-name:var(--font-display)] text-navy text-3xl md:text-4xl font-normal mb-6">
            House cleaning in {n.name}
          </h2>
          {detail.intro.map((para, i) => (
            <p key={i} className="text-ink text-lg leading-relaxed mb-5">{para}</p>
          ))}
          <h3 className="font-[family-name:var(--font-display)] text-navy text-2xl font-normal mt-10 mb-6">
            What we plan for in {n.name} homes
          </h3>
          <ul className="grid gap-x-10 md:grid-cols-2 border-t border-cream-deep">
            {detail.notes.map(note => (
              <li key={note.title} className="py-5 border-b border-cream-deep">
                <p className="font-semibold text-ink">{note.title}</p>
                <p className="text-ink-soft leading-relaxed mt-1">{note.body}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Flat prices for this area (from the rate card) */}
      <section className="max-w-3xl mx-auto px-6 pt-14">
        <h2 className="font-[family-name:var(--font-display)] text-navy text-3xl font-normal mb-2">
          Flat prices in {n.name}
        </h2>
        <p className="text-ink-soft mb-6">
          Priced by home size, never by the hour. Your first visit is a deep clean at the one-time rate; recurring visits drop to the plan rate. Up to 3 full bathrooms included.
        </p>
        <div className="overflow-x-auto bg-white rounded-xl border border-cream-deep">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-cream-deep text-ink">
                <th className="px-4 py-3 font-semibold">Home size</th>
                <th className="px-4 py-3 font-semibold">First or one-time clean</th>
                <th className="px-4 py-3 font-semibold">Bi-weekly</th>
                <th className="px-4 py-3 font-semibold">Weekly</th>
              </tr>
            </thead>
            <tbody>
              {services.sizeBands.map(band => (
                <tr key={band.id} className="border-b border-cream-deep last:border-0 text-ink-soft">
                  <td className="px-4 py-3 text-ink">{band.label}</td>
                  <td className="px-4 py-3">${band.rates.onetime}</td>
                  <td className="px-4 py-3">${band.rates.biweekly}</td>
                  <td className="px-4 py-3">${band.rates.weekly}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-ink-soft text-sm mt-3">Monthly visits are billed at the one-time rate. Homes over 4,500 sq ft get a <Link href="/quote" className="underline hover:text-navy">custom quote</Link>.</p>
      </section>

      {/* First-clean offer (no codes, no deadlines: it is the standing offer) */}
      <section className="max-w-2xl mx-auto px-6 py-14">
        <div className="bg-white rounded-2xl border border-cream-deep shadow-sm overflow-hidden">
          <div className="px-8 py-6 border-b border-cream-deep text-center">
            <h2 className="font-[family-name:var(--font-display)] text-navy text-3xl font-normal mb-2">
              Inside oven and fridge, free
            </h2>
            <p className="text-ink-soft text-sm">{AREA_PAGE_COPY.offerSub.replace('{area}', n.name)}</p>
          </div>
          <div className="px-8 py-8 flex flex-col items-center gap-4">
            <p className="text-ink-soft text-sm text-center max-w-sm">
              No code needed. Plus a photo report after every clean, and our guarantee: if it is still not right after a re-clean, the clean is free.
            </p>
            <Link
              href="/book"
              className="w-full max-w-xs text-center bg-navy text-white font-semibold py-3.5 rounded-lg hover:bg-navy/80 transition-colors"
            >
              See my price
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-4xl mx-auto px-6 pb-14">
        <h2 className="font-[family-name:var(--font-display)] text-navy text-3xl text-center mb-10 font-normal">
          How it works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AREA_PAGE_COPY.steps.map(({ title, body }, i) => (
            <div key={title} className="bg-white rounded-xl border border-cream-deep shadow-sm px-6 py-6 flex flex-col gap-3">
              <span className="w-9 h-9 rounded-full bg-sage/20 text-navy font-bold text-sm flex items-center justify-center">
                {i + 1}
              </span>
              <h3 className="font-semibold text-ink text-base">{title}</h3>
              <p className="text-ink-soft text-sm leading-relaxed">{body.replace('{area}', n.name)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      {n.testimonials.length > 0 && (
        <section className="max-w-4xl mx-auto px-6 pb-14">
          <h2 className="font-[family-name:var(--font-display)] text-navy text-3xl text-center mb-10 font-normal">
            What {n.name} neighbors are saying
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {n.testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-xl border border-cream-deep shadow-sm px-6 py-6 flex flex-col gap-3">
                <div className="flex gap-0.5">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="var(--color-sage)">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-ink text-sm leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
                <p className="font-semibold text-ink text-sm">{t.name}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Referral */}
      {referral.enabled && (
        <section style={{ background: 'linear-gradient(135deg, var(--color-navy) 0%, var(--color-navy-deep) 100%)' }} className="px-6 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-sage-soft text-sm tracking-widest uppercase mb-3">Referral program</p>
            <h2 className="font-[family-name:var(--font-display)] text-white text-4xl font-normal mb-4">
              Give ${referral.giveAmount}, Get ${referral.getAmount}
            </h2>
            <p className="text-sage-soft/80 text-lg mb-3 leading-relaxed">
              Refer a {n.name} neighbor and you both get ${referral.getAmount} off your next clean.
            </p>
            <p className="text-sage-soft/60 text-sm mb-8">
              After your first booking, we&apos;ll email you a personal referral link to share.
            </p>
            <Link
              href="/book"
              className="inline-block bg-sage text-navy font-bold px-8 py-3.5 rounded-lg hover:bg-sage-soft transition-colors"
            >
              Book first, then refer →
            </Link>
          </div>
        </section>
      )}

      {/* Nearby areas and guides (internal links) */}
      {(nearby.length > 0 || guides.length > 0) && (
        <section className="max-w-3xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-2">
          {nearby.length > 0 && (
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-navy text-2xl font-normal mb-4">Also serving nearby</h2>
              <ul className="flex flex-col gap-2">
                {nearby.map(a => (
                  <li key={a.slug}><Link href={`/${a.slug}`} className="text-navy underline underline-offset-4 hover:text-ink">House cleaning in {a.name}</Link></li>
                ))}
              </ul>
            </div>
          )}
          {guides.length > 0 && (
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-navy text-2xl font-normal mb-4">Helpful guides</h2>
              <ul className="flex flex-col gap-2">
                {guides.map(g => (
                  <li key={g.slug}><Link href={`/blog/${g.slug}`} className="text-navy underline underline-offset-4 hover:text-ink">{g.title}</Link></li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Final CTA */}
      <section className="bg-cream-deep px-6 py-16 text-center">
        <h2 className="font-[family-name:var(--font-display)] text-navy text-3xl font-normal mb-3">
          {renderEm(AREA_PAGE_COPY.finalCtaTitle)}
        </h2>
        <p className="text-ink-soft mb-8 max-w-md mx-auto">
          See your exact price for {n.name} and book in under 2 minutes.
        </p>
        <Link
          href="/book"
          className="inline-block bg-navy text-white font-bold text-lg px-10 py-4 rounded-lg hover:bg-navy/80 transition-colors"
        >
          Book my clean →
        </Link>
      </section>

      <SiteFooter />

    </div>
  )
}
