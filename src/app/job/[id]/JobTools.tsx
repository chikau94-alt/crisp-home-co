'use client'

import { useState, useTransition } from 'react'
import { uploadJobPhoto, finishJob } from '@/app/actions/job'

interface Props { bookingId: string; token: string; photoCount: number; completed: boolean }

export default function JobTools({ bookingId, token, photoCount, completed }: Props) {
  const [count, setCount] = useState(photoCount)
  const [done, setDone] = useState(completed)
  const [msg, setMsg] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [pending, start] = useTransition()

  async function onFiles(files: FileList | null) {
    if (!files?.length) return
    setUploading(true)
    setMsg(null)
    let ok = 0
    for (const file of Array.from(files)) {
      const fd = new FormData()
      fd.set('bookingId', bookingId)
      fd.set('token', token)
      fd.set('photo', file)
      const r = await uploadJobPhoto(fd)
      if (r.ok) ok++
      else setMsg(r.error ?? 'Upload failed.')
    }
    setCount(c => c + ok)
    setUploading(false)
  }

  function finish() {
    start(async () => {
      const r = await finishJob(bookingId, token)
      if (r.ok) setDone(true)
      setMsg(r.error ?? null)
    })
  }

  return (
    <section className="mt-10 bg-white rounded-md border border-cream-deep p-5">
      <h2 className="font-[family-name:var(--font-display)] text-navy text-2xl">Photo report</h2>
      <p className="text-ink-soft text-sm mt-1">
        One clear photo of each room when it is finished. The client receives them the moment you send.
      </p>

      <label className="mt-5 flex items-center justify-center min-h-12 rounded-md border border-navy text-navy font-semibold cursor-pointer">
        {uploading ? 'Uploading…' : 'Add photos'}
        <input type="file" accept="image/*" multiple capture="environment" className="sr-only"
               disabled={uploading} onChange={e => { onFiles(e.target.files); e.target.value = '' }} />
      </label>
      <p className="text-ink text-sm mt-3">{count} {count === 1 ? 'photo' : 'photos'} added</p>

      {done ? (
        <p className="mt-5 text-navy font-semibold">Photo report sent. Thank you, great work.</p>
      ) : (
        <button type="button" onClick={finish} disabled={pending || uploading || count === 0}
          className="mt-5 w-full min-h-12 rounded-md bg-sage text-navy font-semibold shadow-sm disabled:opacity-50 transition-colors hover:bg-sage-soft">
          {pending ? 'Sending…' : 'Send photo report'}
        </button>
      )}
      {msg && <p className="mt-3 text-sm text-ink" role="status">{msg}</p>}
    </section>
  )
}
