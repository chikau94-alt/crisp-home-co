'use client'

import { useState, useTransition } from 'react'
import SmsConsent from '@/components/SmsConsent'
import { submitCleanerApplication } from '@/app/actions/cleanerApplication'

const AREAS = [
  'Sugar House', 'The Avenues', 'Federal Heights', 'Yalecrest', 'East Bench', 'Foothill',
  'Holladay', 'Millcreek', 'Cottonwood Heights', 'Murray', 'Sandy', 'Draper',
  'Downtown / Central SLC', 'West Valley / West Jordan',
]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const field =
  'w-full min-h-12 rounded-md border border-cream-deep bg-white px-4 text-ink placeholder:text-mist focus:outline-2 focus:outline-offset-1 focus:outline-navy'
const label = 'block text-sm text-ink mb-2'

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`min-h-10 rounded-md border px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
        on ? 'border-navy bg-navy text-white' : 'border-cream-deep bg-white text-ink hover:border-navy/40'
      }`}
    >
      {children}
    </button>
  )
}

export default function ApplicationForm() {
  const [pending, start] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const [areas, setAreas] = useState<string[]>([])
  const [days, setDays] = useState<string[]>([])

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter(x => x !== v) : [...list, v])

  if (done) {
    return (
      <div className="rounded-md bg-white border border-cream-deep p-8 md:p-10" role="status">
        <h2 className="font-[family-name:var(--font-display)] text-navy text-3xl">Application received.</h2>
        <p className="text-ink-soft text-lg leading-relaxed mt-4">
          Thank you. Chika reads every application himself and will call or text you within two
          business days to set up a short phone call.
        </p>
      </div>
    )
  }

  return (
    <form
      className="rounded-md bg-white border border-cream-deep p-6 md:p-10 flex flex-col gap-7"
      onSubmit={e => {
        e.preventDefault()
        const f = new FormData(e.currentTarget)
        setError(null)
        start(async () => {
          const res = await submitCleanerApplication({
            name: String(f.get('name') ?? ''),
            email: String(f.get('email') ?? ''),
            phone: String(f.get('phone') ?? ''),
            areas,
            experience: String(f.get('experience') ?? ''),
            ownClients: String(f.get('ownClients') ?? ''),
            hasCar: f.get('hasCar') === 'on',
            hasSupplies: f.get('hasSupplies') === 'on',
            availability: days,
            languages: String(f.get('languages') ?? ''),
            heardFrom: String(f.get('heardFrom') ?? ''),
            note: String(f.get('note') ?? ''),
          })
          if (res.ok) setDone(true)
          else setError(res.error ?? 'Something went wrong. Please try again.')
        })
      }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className={label} htmlFor="name">Full name</label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label className={label} htmlFor="phone">Mobile number</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={field} />
          <SmsConsent purpose="your application and, if you clean with us, job offers and assignments" />
        </div>
        <div>
          <label className={label} htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
      </div>

      <fieldset>
        <legend className={label}>Where do you like to work?</legend>
        <div className="flex flex-wrap gap-2">
          {AREAS.map(a => (
            <Chip key={a} on={areas.includes(a)} onClick={() => toggle(areas, setAreas, a)}>{a}</Chip>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className={label} htmlFor="experience">Experience cleaning homes</label>
          <select id="experience" name="experience" required className={field} defaultValue="">
            <option value="" disabled>Choose one</option>
            <option>Less than 1 year</option>
            <option>1 to 3 years</option>
            <option>3 to 5 years</option>
            <option>More than 5 years</option>
          </select>
        </div>
        <div>
          <label className={label} htmlFor="ownClients">Do you clean for your own clients now?</label>
          <select id="ownClients" name="ownClients" required className={field} defaultValue="">
            <option value="" disabled>Choose one</option>
            <option>Yes, I have my own clients</option>
            <option>Yes, a few</option>
            <option>No, I work for a company</option>
            <option>Not right now</option>
          </select>
        </div>
      </div>

      <fieldset>
        <legend className={label}>Which days could you take jobs?</legend>
        <div className="flex flex-wrap gap-2">
          {DAYS.map(d => (
            <Chip key={d} on={days.includes(d)} onClick={() => toggle(days, setDays, d)}>{d}</Chip>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-3">
        <label className="flex items-center gap-3 text-ink">
          <input type="checkbox" name="hasCar" className="h-5 w-5 accent-[var(--color-navy)]" />
          I have my own car
        </label>
        <label className="flex items-center gap-3 text-ink">
          <input type="checkbox" name="hasSupplies" className="h-5 w-5 accent-[var(--color-navy)]" />
          I have my own cleaning supplies and equipment
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className={label} htmlFor="languages">Languages you speak</label>
          <input id="languages" name="languages" placeholder="English, Spanish…" className={field} />
        </div>
        <div>
          <label className={label} htmlFor="heardFrom">Where did you hear about us?</label>
          <input id="heardFrom" name="heardFrom" className={field} />
        </div>
      </div>

      <div>
        <label className={label} htmlFor="note">Anything else we should know? (optional)</label>
        <textarea id="note" name="note" rows={4} className={`${field} py-3`} />
      </div>

      {error && <p className="text-red-700" role="alert">{error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center min-h-13 px-8 rounded-md bg-navy text-white font-semibold hover:bg-navy-deep transition-colors disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
      >
        {pending ? 'Sending…' : 'Send my application'}
      </button>
      <p className="text-ink-soft text-sm -mt-3">Takes about two minutes. We only use your details to contact you about work with Crisp.</p>
    </form>
  )
}
