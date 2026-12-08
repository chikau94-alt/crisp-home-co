'use server'

import { revalidatePath } from 'next/cache'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { verifyJobToken } from '@/lib/jobLink'
import { sendPhotoReportEmail } from '@/lib/email'

const MAX_BYTES = 12 * 1024 * 1024 // 12 MB per photo
const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']

/** Cleaner uploads one photo for a job, authorized by the job link's token. */
export async function uploadJobPhoto(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  const bookingId = String(formData.get('bookingId') ?? '')
  const token     = String(formData.get('token') ?? '')
  const file      = formData.get('photo')

  if (!verifyJobToken(bookingId, token)) return { ok: false, error: 'This job link is not valid.' }
  if (!(file instanceof File) || file.size === 0) return { ok: false, error: 'Choose a photo first.' }
  if (file.size > MAX_BYTES) return { ok: false, error: 'That photo is over 12 MB.' }
  if (file.type && !IMAGE_TYPES.includes(file.type)) return { ok: false, error: 'Upload a JPG, PNG, WebP or HEIC photo.' }

  const db = getSupabaseAdmin()
  const safeName = (file.name || 'photo.jpg').replace(/[^a-zA-Z0-9._-]/g, '_').slice(-80)
  const path = `${bookingId}/${Date.now()}-${safeName}`

  const { error: uploadError } = await db.storage
    .from('booking-photos')
    .upload(path, await file.arrayBuffer(), { contentType: file.type || 'image/jpeg', upsert: false })
  if (uploadError) return { ok: false, error: 'Upload failed. Try again.' }

  const { error: dbError } = await db.from('booking_photos').insert({ booking_id: bookingId, storage_path: path })
  if (dbError) return { ok: false, error: 'Saved the photo but could not record it. Try again.' }

  revalidatePath(`/job/${bookingId}`)
  revalidatePath(`/admin/bookings/${bookingId}`)
  return { ok: true }
}

/** Cleaner finishes the job: marks it complete and sends the client's photo report. */
export async function finishJob(bookingId: string, token: string): Promise<{ ok: boolean; error?: string }> {
  if (!verifyJobToken(bookingId, token)) return { ok: false, error: 'This job link is not valid.' }

  const db = getSupabaseAdmin()
  const { count } = await db
    .from('booking_photos')
    .select('id', { count: 'exact', head: true })
    .eq('booking_id', bookingId)
  if (!count) return { ok: false, error: 'Add at least one photo of each room first.' }

  const { error } = await db.from('bookings').update({ status: 'completed' }).eq('id', bookingId)
  if (error) return { ok: false, error: 'Could not mark the job complete. Try again.' }

  try {
    await sendPhotoReportEmail(bookingId)
  } catch (e) {
    console.error('finishJob: photo report email failed', e)
    return { ok: true, error: 'Job marked complete, but the photo report email failed. Text Chika.' }
  }

  revalidatePath(`/job/${bookingId}`)
  revalidatePath('/admin')
  revalidatePath(`/admin/bookings/${bookingId}`)
  return { ok: true }
}
