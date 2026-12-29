import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { verifyJobToken } from '@/lib/jobLink'
import { SIZE_BANDS, FREQUENCIES, WINDOW_LABELS } from '@/lib/pricing'
import { CRISP_STANDARD } from '@config/content/home'
import JobTools from './JobTools'
import { hasEarlierPaidBooking } from '@/lib/firstClean'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Your job', robots: { index: false, follow: false } }

interface Props {
  params: Promise<{ id: string }>
  searchParams: Promise<{ t?: string }>
}

const EXTRA_LABELS: Record<string, string> = {
  pets: 'Pets in home', heavy: 'Heavy / extra dirty', oven: 'Inside oven', fridge: 'Inside fridge',
  windows: 'Interior windows', laundry: 'Laundry wash and fold', extra_bathrooms: 'Extra bathrooms',
}

export default async function JobPage({ params, searchParams }: Props) {
  const { id } = await params
  const { t } = await searchParams
  if (!verifyJobToken(id, t)) notFound()

  const db = getSupabaseAdmin()
  const { data: b } = await db
    .from('bookings')
    .select(`id, status, scheduled_date, arrival_window, size_band, frequency, created_at,
      addresses ( street, notes ), customers ( name, email ),
      booking_modifiers ( modifier_key, quantity ),
      booking_photos ( id )`)
    .eq('id', id)
    .single()
  if (!b) notFound()

  const addr   = b.addresses as unknown as { street: string; notes: string | null } | null
  const street = addr?.street ?? ''
  const notes  = addr?.notes ?? null
  const cust   = b.customers as unknown as { name: string; email: string } | null
  const first  = (cust?.name ?? '').split(' ')[0]
  const mods   = (b.booking_modifiers ?? []) as Array<{ modifier_key: string; quantity: number }>
  const baths  = mods.find(m => m.modifier_key === 'bathrooms')?.quantity
  const extras = mods
    .filter(m => m.modifier_key !== 'bathrooms')
    .map(m => `${EXTRA_LABELS[m.modifier_key] ?? m.modifier_key}${m.quantity > 1 ? ` ×${m.quantity}` : ''}`)
  // Every first clean includes the inside of the oven and fridge, ticked or not.
  // Make sure the cleaner sees it.
  const isFirstClean = !(await hasEarlierPaidBooking(cust?.email ?? '', b.created_at as string))
  if (isFirstClean) {
    for (const key of ['oven', 'fridge'] as const) {
      if (!mods.some(m => m.modifier_key === key)) extras.push(`${EXTRA_LABELS[key]} (free on the first clean)`)
    }
  }
  const photoCount = (b.booking_photos ?? []).length
  const date = new Date(b.scheduled_date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <main className="min-h-screen bg-cream px-5 py-10">
      <div className="max-w-lg mx-auto">
        <p className="text-mist text-sm">Crisp Home Co. job</p>
        <h1 className="font-[family-name:var(--font-display)] text-navy text-4xl mt-1">{date}</h1>
        <p className="text-ink mt-2">Arrive {WINDOW_LABELS[b.arrival_window] ?? b.arrival_window}</p>

        <section className="bg-white rounded-md border border-cream-deep p-5 mt-6 space-y-2 text-ink">
          <p><span className="text-ink-soft">Client:</span> {first}</p>
          <p>
            <span className="text-ink-soft">Address:</span>{' '}
            <a className="underline" href={`https://maps.google.com/?q=${encodeURIComponent(street)}`}>{street}</a>
          </p>
          <p><span className="text-ink-soft">Home:</span> {SIZE_BANDS.find(s => s.id === b.size_band)?.label ?? b.size_band}{baths ? `, ${baths} bathrooms` : ''}</p>
          <p><span className="text-ink-soft">Plan:</span> {FREQUENCIES.find(f => f.id === b.frequency)?.label ?? b.frequency}</p>
          <p><span className="text-ink-soft">Extras:</span> {extras.length ? extras.join(', ') : 'None'}</p>
          {notes && <p><span className="text-ink-soft">Access notes:</span> {notes}</p>}
        </section>

        <section className="mt-8">
          <h2 className="font-[family-name:var(--font-display)] text-navy text-2xl">The Crisp Standard</h2>
          <p className="text-ink-soft text-sm mt-1">Check every room against this before you photograph it.</p>
          <div className="mt-4 space-y-5">
            {CRISP_STANDARD.map(r => (
              <div key={r.room}>
                <h3 className="text-navy font-semibold">{r.room}</h3>
                <ul className="mt-2 space-y-1.5">
                  {r.tasks.map(task => (
                    <li key={task}>
                      <label className="flex gap-3 items-start text-ink text-sm">
                        <input type="checkbox" className="mt-0.5 h-5 w-5 accent-[#9eaa8f]" />
                        {task}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <JobTools bookingId={b.id} token={t!} photoCount={photoCount} completed={b.status === 'completed'} />
      </div>
    </main>
  )
}
