'use client'

import { useState, useTransition } from 'react'
import { sendPhotoReport } from '@/app/actions/admin'

export default function PhotoReportButton({ bookingId, jobLink }: { bookingId: string; jobLink: string }) {
  const [msg, setMsg] = useState<string | null>(null)
  const [isPending, start] = useTransition()

  return (
    <div className="bg-white rounded-xl border border-cream-deep shadow-sm px-6 py-5 space-y-3">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-ink text-sm">Photo report</p>
          <p className="text-ink-soft text-xs mt-0.5">Emails the client every photo below with the Crisp Standard and the guarantee.</p>
        </div>
        <button
          onClick={() => start(async () => {
            const r = await sendPhotoReport(bookingId)
            setMsg(r.ok ? 'Photo report sent.' : r.error ?? 'Failed to send.')
          })}
          disabled={isPending}
          className="px-5 py-2.5 rounded-md border border-navy text-navy font-semibold text-sm hover:bg-navy hover:text-white transition-colors disabled:opacity-50 whitespace-nowrap"
        >
          {isPending ? 'Sending…' : 'Send photo report'}
        </button>
      </div>
      {msg && <p className="text-sm text-ink" role="status">{msg}</p>}
      <p className="text-xs text-ink-soft break-all">
        Cleaner job link:{' '}
        {jobLink.startsWith('http') ? <a className="underline" href={jobLink}>{jobLink}</a> : jobLink}
      </p>
    </div>
  )
}
