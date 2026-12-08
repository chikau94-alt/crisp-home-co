'use server'

import { requireAdmin } from '@/lib/requireAdmin'
import { jobUrl } from '@/lib/jobLink'
import { sendCleanerJobEmail, sendPhotoReportEmail } from '@/lib/email'
import { sendCleanerJobSMS } from '@/lib/sms'

import { revalidatePath } from 'next/cache'
import { getSupabaseAdmin } from '@/lib/supabase/admin'

// ── Cleaner assignment ────────────────────────────────────────────────────────

export interface AssignResult {
  success: boolean
  conflict: boolean
  conflictDetail?: string
}

export async function assignCleaner(
  bookingId: string,
  cleanerId: string | null
): Promise<AssignResult> {
  await requireAdmin()
  const db = getSupabaseAdmin()

  if (!cleanerId) {
    await db.from('bookings').update({ cleaner_id: null }).eq('id', bookingId)
    revalidatePath('/admin')
    revalidatePath('/admin/schedule')
    return { success: true, conflict: false }
  }

  // Get this booking's date + window
  const { data: booking } = await db
    .from('bookings')
    .select('scheduled_date, arrival_window')
    .eq('id', bookingId)
    .single()

  if (!booking) throw new Error('Booking not found')

  // Conflict: same cleaner already assigned at same date + window
  const { data: conflicts } = await db
    .from('bookings')
    .select('id, customers(name)')
    .eq('cleaner_id', cleanerId)
    .eq('scheduled_date', booking.scheduled_date)
    .eq('arrival_window', booking.arrival_window)
    .neq('id', bookingId)

  const hasConflict = !!conflicts && conflicts.length > 0
  const conflictName = hasConflict
    ? (conflicts[0]?.customers as unknown as { name: string } | null)?.name ?? 'another booking'
    : undefined

  // Assign regardless — conflict is a warning, not a block
  await db.from('bookings').update({ cleaner_id: cleanerId }).eq('id', bookingId)

  // Send the cleaner their job link (job details, photo upload, photo report).
  // A failed notice never blocks the assignment.
  try {
    const { data: cleaner } = await db.from('cleaners').select('name, phone, email').eq('id', cleanerId).single()
    if (cleaner) await notifyCleanerOfJob(bookingId, cleaner)
  } catch (e) {
    console.error('assignCleaner: cleaner notice failed', e)
  }

  revalidatePath('/admin')
  revalidatePath('/admin/schedule')

  return {
    success: true,
    conflict: hasConflict,
    conflictDetail: hasConflict ? `Already assigned to ${conflictName} at this time` : undefined,
  }
}

// ── Mark booking complete ─────────────────────────────────────────────────────

export async function markBookingComplete(bookingId: string) {
  await requireAdmin()
  const { error } = await getSupabaseAdmin()
    .from('bookings')
    .update({ status: 'completed' })
    .eq('id', bookingId)
  if (error) throw new Error('Failed to mark complete: ' + error.message)
  revalidatePath('/admin')
  revalidatePath(`/admin/bookings/${bookingId}`)
}

// ── Completion photo upload ───────────────────────────────────────────────────

export async function uploadCompletionPhoto(formData: FormData) {
  await requireAdmin()
  const file      = formData.get('photo') as File
  const bookingId = formData.get('bookingId') as string

  if (!file || !bookingId) throw new Error('Missing file or booking ID')

  const bytes    = await file.arrayBuffer()
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
  const path     = `${bookingId}/${Date.now()}-${safeName}`

  const { error: uploadError } = await getSupabaseAdmin()
    .storage
    .from('booking-photos')
    .upload(path, bytes, { contentType: file.type, upsert: false })

  if (uploadError) throw new Error('Upload failed: ' + uploadError.message)

  const { error: dbError } = await getSupabaseAdmin()
    .from('booking_photos')
    .insert({ booking_id: bookingId, storage_path: path })

  if (dbError) throw new Error('Failed to save photo record: ' + dbError.message)

  revalidatePath(`/admin/bookings/${bookingId}`)
}

export async function deleteBookingPhoto(photoId: string, storagePath: string, bookingId: string) {
  await requireAdmin()
  await getSupabaseAdmin().storage.from('booking-photos').remove([storagePath])
  await getSupabaseAdmin().from('booking_photos').delete().eq('id', photoId)
  revalidatePath(`/admin/bookings/${bookingId}`)
}

// ── Send reminder email ───────────────────────────────────────────────────────

export async function sendReminderEmail(bookingId: string) {
  await requireAdmin()
  const { sendReminderEmail: send } = await import('@/lib/email')
  await send(bookingId)
}

// ── Cancel booking ────────────────────────────────────────────────────────────

export async function cancelBooking(bookingId: string) {
  await requireAdmin()
  const { error } = await getSupabaseAdmin()
    .from('bookings')
    .update({ status: 'cancelled' })
    .eq('id', bookingId)
  if (error) throw new Error('Failed to cancel booking: ' + error.message)
  revalidatePath('/admin')
  revalidatePath(`/admin/bookings/${bookingId}`)
}

// ── Delete booking ────────────────────────────────────────────────────────────

export async function deleteBooking(bookingId: string) {
  await requireAdmin()
  const db = getSupabaseAdmin()

  // Remove photos from storage first
  const { data: photos } = await db
    .from('booking_photos')
    .select('storage_path')
    .eq('booking_id', bookingId)

  if (photos && photos.length > 0) {
    await db.storage.from('booking-photos').remove(photos.map(p => p.storage_path))
  }

  // Delete child records then booking
  await db.from('booking_photos').delete().eq('booking_id', bookingId)
  await db.from('booking_modifiers').delete().eq('booking_id', bookingId)
  const { error } = await db.from('bookings').delete().eq('id', bookingId)
  if (error) throw new Error('Failed to delete booking: ' + error.message)

  revalidatePath('/admin')
}

// ── Leads ─────────────────────────────────────────────────────────────────────

export async function updateLeadStatus(
  leadId: string,
  status: 'new' | 'contacted' | 'converted' | 'lost'
): Promise<void> {
  await requireAdmin()
  const db = getSupabaseAdmin()
  const patch: Record<string, unknown> = { status }
  if (status === 'contacted')  patch.contacted_at  = new Date().toISOString()
  if (status === 'converted')  patch.converted_at  = new Date().toISOString()

  const { error } = await db.from('leads').update(patch).eq('id', leadId)
  if (error) throw new Error('Failed to update lead: ' + error.message)
  revalidatePath('/admin/leads')
}

export async function updateLeadNotes(leadId: string, notes: string): Promise<void> {
  await requireAdmin()
  const db = getSupabaseAdmin()
  const { error } = await db.from('leads').update({ notes }).eq('id', leadId)
  if (error) throw new Error('Failed to save notes: ' + error.message)
  revalidatePath('/admin/leads')
}

// ── Cleaner job notice + photo report ────────────────────────────────────────

async function notifyCleanerOfJob(bookingId: string, cleaner: { name: string; phone: string | null; email: string | null }) {
  const link = jobUrl(bookingId)
  const sends: Promise<unknown>[] = []
  if (cleaner.email) sends.push(sendCleanerJobEmail(bookingId, { name: cleaner.name, email: cleaner.email }, link))
  if (cleaner.phone) sends.push(sendCleanerJobSMS(bookingId, cleaner.phone, link))
  await Promise.allSettled(sends)
}

/** Admin fallback: send (or resend) the client's photo report. */
export async function sendPhotoReport(bookingId: string): Promise<{ ok: boolean; error?: string }> {
  await requireAdmin()
  const { count } = await getSupabaseAdmin()
    .from('booking_photos')
    .select('id', { count: 'exact', head: true })
    .eq('booking_id', bookingId)
  if (!count) return { ok: false, error: 'Upload at least one photo first.' }
  try {
    await sendPhotoReportEmail(bookingId)
    return { ok: true }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Send failed' }
  }
}
