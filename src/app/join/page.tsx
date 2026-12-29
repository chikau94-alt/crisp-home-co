import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import Image from 'next/image'
import { siteConfig } from '@config/site.config'
import { SiteHeader, SiteFooter } from '@/components/SiteChrome'
import ApplicationForm from './ApplicationForm'
import kitchenWhite from '../../../public/images/kitchen-white.jpg'

const { business } = siteConfig
const display = 'font-[family-name:var(--font-display)]'

export const metadata: Metadata = pageMetadata({
  title:       `Cleaning Jobs in Salt Lake City: Clean with Crisp | ${business.name}`,
  description: 'Independent house cleaners in Salt Lake City: we find the clients and handle booking and payment. Flat pay per job, paid within 48 hours. You choose your jobs. Apply in two minutes.',
  path:        '/join',
})

const OFFER = [
  { title: 'We find the clients', body: 'Crisp markets, books and bills homes on the east side of Salt Lake. No marketing, no quoting, no chasing invoices.' },
  { title: 'Flat pay per job', body: 'You see the pay for each job before you accept it. Paid within 48 hours of every clean.' },
  { title: 'You stay independent', body: 'Choose the jobs, days and areas you want. Keep your own clients. Use your own supplies and methods.' },
  { title: 'Homes that are set up for you', body: 'Clear checklist, notes from the homeowner, and a 2-hour arrival window agreed in advance.' },
]

const LOOKING_FOR = [
  'At least one year cleaning homes, with two past clients we can call',
  'Your own car and your own supplies and equipment',
  'On time, every time, and you text if something changes',
  'Willing to complete a background check (we cover the cost)',
]

const STEPS = [
  { title: 'Apply', body: 'Two minutes, below.' },
  { title: 'A 10-minute call', body: 'We talk through your experience, areas and availability.' },
  { title: 'Meet and references', body: 'A quick coffee, and we call two of your past clients.' },
  { title: 'A paid trial clean', body: 'Full rate. If it is a fit, you start getting job offers.' },
]

export default function JoinPage() {
  return (
    <main className="flex flex-col min-h-screen bg-cream font-[family-name:var(--font-body)]">
      <section className="relative bg-navy-deep text-white overflow-hidden">
        <Image src={kitchenWhite} alt="" fill priority placeholder="blur" sizes="100vw" className="object-cover opacity-30" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-navy-deep/40" />
        <div className="relative">
          <SiteHeader variant="overlay" />
          <div className="px-5 md:px-8 pt-36 pb-20 md:pt-44 md:pb-28">
            <div className="max-w-6xl mx-auto">
              <p className="text-sage-soft text-lg mb-5">For independent house cleaners in Salt Lake City</p>
              <h1 className={`${display} font-light text-[3rem] leading-[1] md:text-[6rem] md:leading-[0.95] tracking-[-0.02em] max-w-4xl`}>
                You clean. We handle the rest.
              </h1>
              <p className="text-white/80 text-lg md:text-xl leading-relaxed mt-8 max-w-2xl">
                You already know how to clean a house right. Crisp Home Co. is a new flat-rate cleaning company on
                Salt Lake&apos;s east side: we find the clients, book them and collect the payment, and you see the flat
                pay for each job before you take it.
              </p>
              <a
                href="#apply"
                className="mt-10 inline-flex items-center justify-center min-h-13 px-8 rounded-md bg-sage text-navy font-semibold hover:bg-sage-soft transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-soft"
              >
                Apply in two minutes
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 md:px-8 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <h2 className={`${display} font-light text-navy text-[2.4rem] leading-[1.05] md:text-6xl tracking-[-0.015em] max-w-3xl text-balance`}>
            The parts of the job you never liked, handled.
          </h2>
          <ul className="mt-14 grid gap-x-16 md:grid-cols-2 border-t border-navy/20">
            {OFFER.map(o => (
              <li key={o.title} className="py-8 border-b border-navy/20">
                <h3 className={`${display} text-navy text-2xl`}>{o.title}</h3>
                <p className="text-ink-soft text-lg leading-relaxed mt-2">{o.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white border-y border-cream-deep px-5 md:px-8 py-20 md:py-28">
        <div className="max-w-6xl mx-auto grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className={`${display} font-light text-navy text-4xl md:text-5xl tracking-[-0.01em]`}>Who we are looking for</h2>
            <ul className="mt-8">
              {LOOKING_FOR.map(l => (
                <li key={l} className="flex items-start gap-4 py-4 border-t border-cream-deep text-ink text-lg leading-snug">
                  <svg aria-hidden="true" className="mt-1 shrink-0 text-sage" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  {l}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={`${display} font-light text-navy text-4xl md:text-5xl tracking-[-0.01em]`}>How it works</h2>
            <ol className="mt-8">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-6 py-4 border-t border-cream-deep">
                  <span className={`${display} font-light text-sage text-4xl leading-none w-8 shrink-0 tabular-nums`} aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="text-ink text-lg font-medium">{s.title}</h3>
                    <p className="text-ink-soft leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="apply" className="scroll-mt-4 px-5 md:px-8 py-20 md:py-28">
        <div className="max-w-3xl mx-auto">
          <h2 className={`${display} font-light text-navy text-4xl md:text-5xl tracking-[-0.01em]`}>Apply</h2>
          <p className="text-ink-soft text-lg leading-relaxed mt-4 mb-10">
            Questions first? Text or call {business.phoneDisplay}.
          </p>
          <ApplicationForm />
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
