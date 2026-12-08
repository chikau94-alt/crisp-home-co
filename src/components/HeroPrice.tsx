'use client'

import { useState } from 'react'
import Link from 'next/link'
import { siteConfig } from '@config/site.config'

const { sizeBands } = siteConfig.services

const FREQS = [
  { id: 'biweekly', label: 'Every 2 weeks' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'onetime', label: 'Just once' },
] as const

type FreqId = (typeof FREQS)[number]['id']

const SHORT_SIZE: Record<string, string> = {
  under1500: 'Under 1,500',
  '1500to2500': '1,500–2,500',
  '2500to3500': '2,500–3,500',
  '3500to4500': '3,500–4,500',
}

/**
 * The hero's centerpiece: the brand's whole promise is "your exact price,
 * right now", so the hero shows it instead of describing it.
 */
export default function HeroPrice() {
  const [sizeId, setSizeId] = useState<string>(sizeBands[1].id)
  const [freq, setFreq] = useState<FreqId>('biweekly')

  const band = sizeBands.find(b => b.id === sizeId) ?? sizeBands[1]
  const firstVisit = band.rates.onetime
  const perVisit =
    freq === 'weekly' ? band.rates.weekly : freq === 'biweekly' ? band.rates.biweekly : band.rates.onetime
  const recurring = freq !== 'onetime'

  return (
    <div className="w-full rounded-xl bg-white text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] overflow-hidden">
      <div className="p-6 md:p-8 flex flex-col gap-6">
        <fieldset>
          <legend className="text-sm text-ink-soft mb-3">Your home, in square feet</legend>
          <div className="grid grid-cols-2 gap-2">
            {sizeBands.map(b => (
              <button
                key={b.id}
                type="button"
                aria-pressed={b.id === sizeId}
                onClick={() => setSizeId(b.id)}
                className={`min-h-11 rounded-md border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                  b.id === sizeId
                    ? 'border-navy bg-navy text-white'
                    : 'border-cream-deep bg-cream/60 text-ink hover:border-navy/40'
                }`}
              >
                {SHORT_SIZE[b.id] ?? b.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm text-ink-soft mb-3">How often</legend>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {FREQS.map(f => (
              <button
                key={f.id}
                type="button"
                aria-pressed={f.id === freq}
                onClick={() => setFreq(f.id)}
                className={`min-h-11 rounded-md border px-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                  f.id === freq
                    ? 'border-navy bg-navy text-white'
                    : 'border-cream-deep bg-cream/60 text-ink hover:border-navy/40'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="bg-cream border-t border-cream-deep px-6 md:px-8 py-6" aria-live="polite">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-[family-name:var(--font-display)] text-navy text-6xl md:text-7xl leading-none tracking-tight tabular-nums">
              ${perVisit}
            </p>
            <p className="text-ink-soft text-sm mt-2">
              {recurring ? 'per visit, up to 3 bathrooms' : 'deep clean, oven and fridge free'}
            </p>
          </div>
          <Link
            href="/book"
            className="shrink-0 inline-flex items-center justify-center min-h-12 px-6 rounded-md bg-sage text-navy font-semibold hover:bg-sage-soft transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            Book this clean
          </Link>
        </div>
        {recurring && (
          <p className="text-sm text-ink mt-4 pt-4 border-t border-cream-deep">
            Your first visit is a deep clean at ${firstVisit}, inside oven and fridge included free.
            {freq !== 'monthly' && ` After that, $${perVisit} every visit.`}
          </p>
        )}
      </div>
    </div>
  )
}
