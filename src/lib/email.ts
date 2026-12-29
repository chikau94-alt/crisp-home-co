import { Resend } from 'resend'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { SIZE_BANDS, FREQUENCIES, WINDOW_LABELS, fmt } from '@/lib/pricing'
import { siteConfig } from '@config/site.config'
import { optOutUrl } from '@/lib/jobLink'

// Created on first send, not at import: builds (including Vercel previews)
// must not need the API key just to compile pages that import this file.
let _resend: Resend | null = null
function resend(): Resend {
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY)
  return _resend
}

const BIZ = siteConfig.business
const C   = siteConfig.branding.colors
const REF = siteConfig.marketing.referral

const FROM = `${BIZ.name} <${BIZ.email}>`

const ADMIN_TO   = process.env.ADMIN_EMAIL!
const BRAND_URL  = BIZ.siteUrl

const ADDON_LABELS: Record<string, string> = {
  pets:    'Pets in home', heavy:  'Heavy / extra dirty',
  oven:    'Inside oven',  fridge: 'Inside fridge',
  windows: 'Interior windows', laundry: 'Laundry wash & fold',
}

// ── Shared data fetch ─────────────────────────────────────────────────────────

interface EmailData {
  bookingId: string
  customerName: string
  firstName: string
  customerEmail: string
  customerPhone: string
  address: string
  sizeBandLabel: string
  frequencyLabel: string
  formattedDate: string
  arrivalLabel: string
  isRecurring: boolean
  chargedToday: number
  recurringAmount: number | null
  recurringLabel: string | null
  addons: { label: string; amount: number }[]
}

async function fetchEmailData(bookingId: string): Promise<EmailData> {
  const db = getSupabaseAdmin()

  const { data: booking, error } = await db
    .from('bookings')
    .select(`
      id, scheduled_date, arrival_window, frequency, size_band,
      first_visit_price, recurring_price, one_time_price,
      customers ( name, email, phone ),
      addresses ( street ),
      booking_modifiers ( modifier_key, quantity, unit_price )
    `)
    .eq('id', bookingId)
    .single()

  if (error || !booking) throw new Error('Email: booking not found for ' + bookingId)

  const customer   = booking.customers as unknown as { name: string; email: string; phone: string }
  const addr       = booking.addresses as unknown as { street: string }
  const rawAddons  = (booking.booking_modifiers ?? []) as Array<{ modifier_key: string; quantity: number; unit_price: number }>
  const isRecurring = booking.frequency === 'weekly' || booking.frequency === 'biweekly'

  const sizeBandLabel   = SIZE_BANDS.find(b => b.id === booking.size_band)?.label ?? booking.size_band
  const frequencyLabel  = FREQUENCIES.find(f => f.id === booking.frequency)?.label ?? booking.frequency

  const schedDate    = new Date(booking.scheduled_date + 'T12:00:00')
  const formattedDate = schedDate.toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  })

  const addons = rawAddons.map(a => ({
    label:  `${ADDON_LABELS[a.modifier_key] ?? a.modifier_key}${a.quantity > 1 ? ` ×${a.quantity}` : ''}`,
    amount: a.quantity * a.unit_price,
  }))

  const recurringLabel = booking.frequency === 'weekly' ? 'week' : booking.frequency === 'biweekly' ? '2 weeks' : null

  return {
    bookingId,
    customerName:   customer.name,
    firstName:      customer.name.split(' ')[0],
    customerEmail:  customer.email,
    customerPhone:  customer.phone,
    address:        addr.street,
    sizeBandLabel,
    frequencyLabel,
    formattedDate,
    arrivalLabel:   WINDOW_LABELS[booking.arrival_window] ?? booking.arrival_window,
    isRecurring,
    chargedToday:   isRecurring ? (booking.first_visit_price ?? 0) : (booking.one_time_price ?? 0),
    recurringAmount: isRecurring ? booking.recurring_price : null,
    recurringLabel,
    addons,
  }
}

// ── Customer confirmation email ───────────────────────────────────────────────

export async function sendBookingConfirmation(bookingId: string) {
  const d = await fetchEmailData(bookingId)

  const addonsHtml = d.addons.length > 0
    ? d.addons.map(a => `
        <tr>
          <td style="padding:4px 0; color:${C.inkSoft}; font-size:14px;">${a.label}</td>
          <td style="padding:4px 0; color:${C.inkSoft}; font-size:14px; text-align:right;">${fmt(a.amount)}</td>
        </tr>`).join('')
    : ''

  const pricingHtml = d.isRecurring ? `
    <tr>
      <td colspan="2" style="padding:12px 0 4px; border-top:1px solid ${C.surfaceDeep};">
        <p style="margin:0; font-size:11px; text-transform:uppercase; letter-spacing:0.1em; color:${C.muted};">Charged today (first deep clean)</p>
      </td>
    </tr>
    <tr>
      <td style="padding:2px 0 8px; color:${C.primary}; font-size:22px; font-family:Georgia,serif; font-weight:400;">${fmt(d.chargedToday)}</td>
      <td></td>
    </tr>
    <tr>
      <td style="padding:4px 0; color:${C.inkSoft}; font-size:14px;">Then per ${d.recurringLabel}</td>
      <td style="padding:4px 0; color:${C.primary}; font-size:14px; text-align:right; font-weight:600;">${d.recurringAmount ? fmt(d.recurringAmount) : ''}</td>
    </tr>
    ${addonsHtml}
  ` : `
    <tr>
      <td colspan="2" style="padding:12px 0 4px; border-top:1px solid ${C.surfaceDeep};">
        <p style="margin:0; font-size:11px; text-transform:uppercase; letter-spacing:0.1em; color:${C.muted};">Total charged</p>
      </td>
    </tr>
    <tr>
      <td style="padding:2px 0 8px; color:${C.primary}; font-size:22px; font-family:Georgia,serif; font-weight:400;">${fmt(d.chargedToday)}</td>
      <td></td>
    </tr>
    ${addonsHtml}
  `

  const html = emailShell({
    preheader: `Your booking is confirmed — ${d.formattedDate}, ${d.arrivalLabel}`,
    body: `
      <h1 style="font-family:Georgia,serif; font-size:28px; color:${C.primary}; margin:0 0 8px; font-weight:400;">
        Consider it handled, ${d.firstName}.
      </h1>
      <p style="color:${C.inkSoft}; font-size:15px; margin:0 0 28px; line-height:1.6;">
        Your booking is confirmed. Here's everything you need to know about your upcoming clean.
      </p>

      <table width="100%" cellpadding="0" cellspacing="0" style="background:${C.surface}; border-radius:8px; overflow:hidden; margin-bottom:24px;">
        <tr>
          <td style="padding:20px 24px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding:4px 0;">
                  <span style="font-size:11px; text-transform:uppercase; letter-spacing:0.1em; color:${C.muted};">Date</span><br>
                  <span style="font-size:15px; color:${C.ink}; font-weight:500;">${d.formattedDate}</span>
                </td>
              </tr>
              <tr>
                <td style="padding:8px 0 4px;">
                  <span style="font-size:11px; text-transform:uppercase; letter-spacing:0.1em; color:${C.muted};">Arrival window</span><br>
                  <span style="font-size:15px; color:${C.ink}; font-weight:500;">${d.arrivalLabel}</span>
                </td>
              </tr>
              <tr>
                <td style="padding:8px 0 4px;">
                  <span style="font-size:11px; text-transform:uppercase; letter-spacing:0.1em; color:${C.muted};">Service</span><br>
                  <span style="font-size:15px; color:${C.ink}; font-weight:500;">${d.sizeBandLabel} · ${d.frequencyLabel}</span>
                </td>
              </tr>
              <tr>
                <td style="padding:8px 0 4px;">
                  <span style="font-size:11px; text-transform:uppercase; letter-spacing:0.1em; color:${C.muted};">Address</span><br>
                  <span style="font-size:15px; color:${C.ink}; font-weight:500;">${d.address}</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
        ${pricingHtml}
      </table>

      ${d.isRecurring ? `
      <p style="color:${C.inkSoft}; font-size:13px; line-height:1.6; background:${C.surface}; border-radius:6px; padding:12px 16px; margin-bottom:24px;">
        After this first deep clean, your saved card is charged <strong style="color:${C.ink};">${d.recurringAmount ? fmt(d.recurringAmount) : ''} per ${d.recurringLabel}</strong>, once each visit is done. No contract.
      </p>
      ` : ''}

      <p style="color:${C.inkSoft}; font-size:14px; line-height:1.7; margin-bottom:24px;">
        When your cleaner finishes, a photo of every room lands in this inbox. Anything missed, tell us within
        48 hours and we come back. Need to reschedule? Reply to this email or reach us at
        <a href="mailto:${BIZ.email}" style="color:${C.accent}; text-decoration:none;">${BIZ.email}</a>.
      </p>
    `,
  })

  await resend().emails.send({
    from:    FROM,
    to:      d.customerEmail,
    subject: `Booking confirmed — ${d.formattedDate}`,
    html,
  })
}

// ── Admin notification email ──────────────────────────────────────────────────

export async function sendAdminNotification(bookingId: string) {
  const d = await fetchEmailData(bookingId)

  const html = emailShell({
    preheader: `New booking: ${d.customerName} — ${d.formattedDate}`,
    body: `
      <h1 style="font-family:Georgia,serif; font-size:24px; color:${C.primary}; margin:0 0 20px; font-weight:400;">
        New booking: ${d.customerName}
      </h1>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
        ${detailRow('Date',      d.formattedDate)}
        ${detailRow('Arrival',   d.arrivalLabel)}
        ${detailRow('Service',   `${d.sizeBandLabel} · ${d.frequencyLabel}`)}
        ${detailRow('Address',   d.address)}
        ${detailRow('Phone',     d.customerPhone)}
        ${detailRow('Email',     d.customerEmail)}
        ${detailRow('Charged',   fmt(d.chargedToday) + (d.isRecurring ? ` today, then ${fmt(d.recurringAmount ?? 0)} per ${d.recurringLabel}` : ''))}
        ${d.addons.length > 0 ? detailRow('Add-ons', d.addons.map(a => a.label).join(', ')) : ''}
      </table>

      <a href="${BRAND_URL}/admin/bookings/${bookingId}"
         style="display:inline-block; background:${C.primary}; color:#ffffff; text-decoration:none; font-size:14px; font-weight:600; padding:12px 24px; border-radius:6px;">
        View in admin →
      </a>
    `,
  })

  await resend().emails.send({
    from:    FROM,
    to:      ADMIN_TO,
    subject: `New booking: ${d.customerName} — ${d.formattedDate}`,
    html,
  })
}

// ── Reminder email (day before) ───────────────────────────────────────────────

export async function sendReminderEmail(bookingId: string) {
  const d = await fetchEmailData(bookingId)

  const html = emailShell({
    preheader: `Your clean is tomorrow — ${d.arrivalLabel}`,
    body: `
      <h1 style="font-family:Georgia,serif; font-size:28px; color:${C.primary}; margin:0 0 8px; font-weight:400;">
        Your clean is tomorrow, ${d.firstName}.
      </h1>
      <p style="color:${C.inkSoft}; font-size:15px; margin:0 0 28px; line-height:1.6;">
        Your ${BIZ.name} cleaner arrives tomorrow in your ${d.arrivalLabel} window.
      </p>

      <table width="100%" cellpadding="0" cellspacing="0" style="background:${C.surface}; border-radius:8px; margin-bottom:28px;">
        <tr>
          <td style="padding:20px 24px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding:4px 0;">
                  <span style="font-size:11px; text-transform:uppercase; letter-spacing:0.1em; color:${C.muted};">Date</span><br>
                  <span style="font-size:15px; color:${C.ink}; font-weight:500;">${d.formattedDate}</span>
                </td>
              </tr>
              <tr>
                <td style="padding:8px 0 4px;">
                  <span style="font-size:11px; text-transform:uppercase; letter-spacing:0.1em; color:${C.muted};">Arrival window</span><br>
                  <span style="font-size:15px; color:${C.ink}; font-weight:500;">${d.arrivalLabel}</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <p style="font-family:Georgia,serif; font-size:17px; color:${C.primary}; margin:0 0 12px; font-weight:400;">
        A few things to prepare:
      </p>
      <ul style="color:${C.inkSoft}; font-size:14px; line-height:1.8; margin:0 0 24px; padding-left:20px;">
        <li>Clear access to the main areas you'd like cleaned</li>
        <li>Secure any pets during the visit</li>
        <li>Leave a note for your cleaner if there's anything specific to focus on</li>
      </ul>

      <p style="color:${C.inkSoft}; font-size:14px; line-height:1.7;">
        Questions or need to reschedule? Reply to this email or reach us at
        <a href="mailto:${BIZ.email}" style="color:${C.accent}; text-decoration:none;">${BIZ.email}</a>.
      </p>
    `,
  })

  await resend().emails.send({
    from:    FROM,
    to:      d.customerEmail,
    subject: `Reminder: your clean is tomorrow — ${d.arrivalLabel}`,
    html,
  })
}

// ── Review request email (sent 24h after completed clean) ────────────────────

export async function sendReviewRequestEmail(bookingId: string) {
  const d = await fetchEmailData(bookingId)

  const GOOGLE_REVIEW_URL = siteConfig.integrations.googleReviewUrl ?? BIZ.siteUrl

  const html = emailShell({
    preheader: `How did your clean go, ${d.firstName}? We'd love to hear from you.`,
    body: `
      <h1 style="font-family:Georgia,serif; font-size:28px; color:${C.primary}; margin:0 0 8px; font-weight:400;">
        How was your clean, ${d.firstName}?
      </h1>
      <p style="color:${C.inkSoft}; font-size:15px; margin:0 0 24px; line-height:1.6;">
        If the house looked the way the photo report showed, a 60-second Google review tells other
        ${BIZ.city} homeowners exactly what to expect from a new company. It's the single biggest help
        you can give us.
      </p>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
        <tr>
          <td align="center">
            <a href="${GOOGLE_REVIEW_URL}"
               style="display:inline-block; background:${C.accent}; color:${C.primary}; text-decoration:none;
                      font-size:15px; font-weight:600; padding:14px 32px; border-radius:6px;
                      letter-spacing:0.01em;">
              Leave a Google Review ★
            </a>
          </td>
        </tr>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0"
             style="background:${C.surface}; border-radius:8px; margin-bottom:24px;">
        <tr>
          <td style="padding:20px 24px;">
            <p style="margin:0 0 6px; font-size:11px; text-transform:uppercase;
                      letter-spacing:0.1em; color:${C.muted};">Your clean</p>
            <p style="margin:0; font-size:15px; color:${C.ink}; font-weight:500;">
              ${d.formattedDate} · ${d.sizeBandLabel}
            </p>
          </td>
        </tr>
      </table>

      <p style="color:${C.inkSoft}; font-size:14px; line-height:1.7; margin-bottom:8px;">
        If anything wasn't right, reply here within 48 hours and we come back to re-clean it, free. Still not right? That clean is free.
      </p>
      <p style="color:${C.inkSoft}; font-size:14px; line-height:1.7;">
        Thank you for choosing ${BIZ.name}
      </p>
    `,
  })

  await resend().emails.send({
    from:    FROM,
    to:      d.customerEmail,
    subject: `How was your clean, ${d.firstName}? ⭐`,
    html,
  })
}

// ── Referral reward email (sent to referrer when friend books) ────────────────

export async function sendReferralRewardEmail(
  referrerEmail: string,
  referrerName: string,
  referredName: string,
  rewardCode: string,
) {
  const firstName = referrerName.split(' ')[0]
  const html = emailShell({
    preheader: `${referredName} just booked — you've earned $${REF.getAmount} off your next clean.`,
    body: `
      <h1 style="font-family:Georgia,serif; font-size:28px; color:${C.primary}; margin:0 0 8px; font-weight:400;">
        Your referral paid off, ${firstName}.
      </h1>
      <p style="color:${C.inkSoft}; font-size:15px; margin:0 0 24px; line-height:1.6;">
        ${referredName} just completed their first clean using your referral link.
        As a thank-you, here's <strong style="color:${C.primary};">$${REF.getAmount} off</strong> your next booking.
      </p>

      <table width="100%" cellpadding="0" cellspacing="0"
             style="background:${C.primary}; border-radius:8px; margin-bottom:28px;">
        <tr>
          <td align="center" style="padding:24px;">
            <p style="margin:0 0 6px; font-size:11px; text-transform:uppercase;
                      letter-spacing:0.12em; color:${C.accent};">Your reward code</p>
            <p style="margin:0; font-family:Georgia,serif; font-size:32px;
                      color:${C.paper}; letter-spacing:0.08em;">${rewardCode}</p>
          </td>
        </tr>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
        <tr>
          <td align="center">
            <a href="${BRAND_URL}/book"
               style="display:inline-block; background:${C.accent}; color:${C.primary}; text-decoration:none;
                      font-size:15px; font-weight:600; padding:14px 32px; border-radius:6px;">
              Book My Next Clean →
            </a>
          </td>
        </tr>
      </table>

      <p style="color:${C.inkSoft}; font-size:13px; line-height:1.7;">
        Enter the code above at checkout. Valid for 90 days. Thank you for spreading the word —
        you're what makes ${BIZ.name} grow.
      </p>
    `,
  })

  await resend().emails.send({
    from:    FROM,
    to:      referrerEmail,
    subject: `You've earned $${REF.getAmount} off — ${referredName} just booked!`,
    html,
  })
}

// ── Abandoned booking recovery email ─────────────────────────────────────────

export async function sendAbandonedBookingEmail(
  customerEmail: string,
  firstName: string,
) {
  const html = emailShell({
    preheader: 'You left something behind — your booking is waiting.',
    optOut: optOutUrl(customerEmail),
    body: `
      <h1 style="font-family:Georgia,serif; font-size:28px; color:${C.primary}; margin:0 0 8px; font-weight:400;">
        You left something behind, ${firstName}.
      </h1>
      <p style="color:${C.inkSoft}; font-size:15px; margin:0 0 24px; line-height:1.6;">
        It looks like you started a booking with ${BIZ.name} but didn't finish.
        Your price is saved — it only takes 2 more minutes to confirm your clean.
      </p>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
        <tr>
          <td align="center">
            <a href="${BRAND_URL}/book"
               style="display:inline-block; background:${C.accent}; color:${C.primary}; text-decoration:none;
                      font-size:15px; font-weight:600; padding:14px 32px; border-radius:6px;">
              Complete My Booking →
            </a>
          </td>
        </tr>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0"
             style="background:${C.surface}; border-radius:8px; margin-bottom:24px;">
        <tr>
          <td style="padding:20px 24px;">
            <p style="margin:0 0 10px; font-size:14px; color:${C.inkSoft}; line-height:1.6;">
              ✓ &nbsp;The same flat price you saw, never hourly
            </p>
            <p style="margin:0 0 10px; font-size:14px; color:${C.inkSoft}; line-height:1.6;">
              ✓ &nbsp;Any day in the next 30 days, in a 2-hour window you pick
            </p>
            <p style="margin:0 0 10px; font-size:14px; color:${C.inkSoft}; line-height:1.6;">
              ✓ &nbsp;Background-checked, insured cleaners and a photo of every room
            </p>
            <p style="margin:0; font-size:14px; color:${C.inkSoft}; line-height:1.6;">
              ✓ &nbsp;Anything missed, re-cleaned free within 48 hours
            </p>
          </td>
        </tr>
      </table>

      <p style="color:${C.inkSoft}; font-size:14px; line-height:1.7;">
        Questions? Reply to this email — we're happy to help.
      </p>
    `,
  })

  await resend().emails.send({
    from:    FROM,
    to:      customerEmail,
    subject: `You left something behind — your booking is waiting`,
    html,
  })
}

// ── Free-quote lead emails ────────────────────────────────────────────────────

interface LeadEmail {
  name: string
  email: string
  phone: string
  sizeBand?: string | null
  serviceType?: string | null
  message?: string | null
  preferredContact?: string | null
}

// Sent to YOU the instant a lead comes in. Plain and scannable — built for speed.
export async function sendLeadNotificationToAdmin(lead: LeadEmail) {
  const row = (label: string, value?: string | null) =>
    value
      ? `<tr><td style="padding:6px 0; color:${C.muted}; font-size:13px; width:140px;">${label}</td>
         <td style="padding:6px 0; color:${C.ink}; font-size:14px;">${value}</td></tr>`
      : ''

  const html = emailShell({
    preheader: `New lead: ${lead.name} — ${lead.phone}`,
    body: `
      <h1 style="font-family:Georgia,serif; font-size:26px; color:${C.primary}; margin:0 0 6px; font-weight:400;">
        🔥 New lead — call them back fast.
      </h1>
      <p style="color:${C.inkSoft}; font-size:14px; margin:0 0 24px; line-height:1.6;">
        Speed wins. The faster you reach out, the more likely they book.
      </p>
      <table width="100%" cellpadding="0" cellspacing="0" style="background:${C.surface}; border-radius:8px; padding:8px 20px; margin-bottom:24px;">
        <tr><td style="padding:8px 0;">
          <table width="100%" cellpadding="0" cellspacing="0">
            ${row('Name', lead.name)}
            ${row('Phone', lead.phone)}
            ${row('Email', lead.email)}
            ${row('Home size', lead.sizeBand)}
            ${row('Interested in', lead.serviceType)}
            ${row('Prefers', lead.preferredContact)}
            ${row('Message', lead.message)}
          </table>
        </td></tr>
      </table>
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr><td align="center">
          <a href="tel:${(lead.phone || '').replace(/[^0-9+]/g, '')}"
             style="display:inline-block; background:${C.accent}; color:${C.primary}; text-decoration:none;
                    font-size:15px; font-weight:600; padding:14px 32px; border-radius:6px;">
            Call ${lead.name.split(' ')[0]} now →
          </a>
        </td></tr>
      </table>
    `,
  })

  await resend().emails.send({
    from:     FROM,
    to:       ADMIN_TO,
    replyTo:  lead.email,
    subject:  `🔥 New lead: ${lead.name} — ${lead.phone}`,
    html,
  })
}

// Auto-reply to the customer so they know a human is coming. Builds trust and
// reduces the chance they go shop a competitor while waiting.
export async function sendLeadConfirmationToCustomer(lead: LeadEmail) {
  const firstName = lead.name.split(' ')[0]
  const html = emailShell({
    preheader: `Thanks ${firstName} — we'll be in touch shortly.`,
    body: `
      <h1 style="font-family:Georgia,serif; font-size:28px; color:${C.primary}; margin:0 0 8px; font-weight:400;">
        Thanks, ${firstName} — we've got your request.
      </h1>
      <p style="color:${C.inkSoft}; font-size:15px; margin:0 0 24px; line-height:1.6;">
        We'll reply with an exact price for your home and answer anything you asked.
      </p>
      <table width="100%" cellpadding="0" cellspacing="0"
             style="background:${C.surface}; border-radius:8px; margin-bottom:24px;">
        <tr><td style="padding:20px 24px;">
          <p style="margin:0 0 10px; font-size:14px; color:${C.inkSoft}; line-height:1.6;">✓ &nbsp;A flat price by home size, never hourly</p>
          <p style="margin:0 0 10px; font-size:14px; color:${C.inkSoft}; line-height:1.6;">✓ &nbsp;Background-checked, insured cleaners</p>
          <p style="margin:0 0 10px; font-size:14px; color:${C.inkSoft}; line-height:1.6;">✓ &nbsp;A photo of every room after every clean</p>
          <p style="margin:0; font-size:14px; color:${C.inkSoft}; line-height:1.6;">✓ &nbsp;Anything missed, re-cleaned free within 48 hours</p>
        </td></tr>
      </table>
      <p style="color:${C.inkSoft}; font-size:15px; margin:0 0 24px; line-height:1.6;">
        Under 4,500 square feet? Your exact price is already online:
      </p>
      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:8px;">
        <tr><td align="center">
          <a href="${BRAND_URL}/book"
             style="display:inline-block; background:${C.accent}; color:${C.primary}; text-decoration:none;
                    font-size:15px; font-weight:600; padding:14px 32px; border-radius:6px;">
            See My Instant Price →
          </a>
        </td></tr>
      </table>
      <p style="color:${C.muted}; font-size:13px; margin:20px 0 0; line-height:1.6;">
        Questions? Just reply to this email — we're happy to help.
      </p>
    `,
  })

  await resend().emails.send({
    from:    FROM,
    to:      lead.email,
    subject: `Thanks ${firstName} — your ${BIZ.name} quote is on the way`,
    html,
  })
}

// ── Shared HTML helpers ───────────────────────────────────────────────────────

function emailShell({ preheader, body, optOut }: { preheader: string; body: string; optOut?: string }): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${BIZ.name}</title>
  <!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
</head>
<body style="margin:0; padding:0; background:${C.surface}; -webkit-text-size-adjust:100%;">
  <!-- Preheader text (hidden) -->
  <div style="display:none; max-height:0; overflow:hidden; color:${C.surface};">${preheader}</div>

  <!-- Wrapper -->
  <table width="100%" cellpadding="0" cellspacing="0" style="background:${C.surface};">
    <tr>
      <td align="center" style="padding:40px 16px 48px;">

        <!-- Card -->
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,${C.primary} 0%,${C.primaryDeep} 100%); border-radius:12px 12px 0 0; padding:28px 40px;">
              <p style="font-family:Georgia,'Times New Roman',serif; color:${C.paper}; font-size:20px; margin:0; font-weight:400; letter-spacing:-0.01em;">
                ${BIZ.name}
              </p>
              <p style="color:${C.accent}; font-size:12px; margin:5px 0 0; font-style:italic; font-family:Georgia,serif;">
                &ldquo;${BIZ.tagline}&rdquo;
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:${C.paper}; padding:36px 40px;">
              ${body}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:${C.surface}; border-radius:0 0 12px 12px; padding:20px 40px; text-align:center; border-top:1px solid ${C.surfaceDeep};">
              <p style="color:${C.muted}; font-size:12px; margin:0; line-height:1.6;">
                ${BIZ.serviceAreaLabel} &nbsp;·&nbsp;
                <a href="mailto:${BIZ.email}" style="color:${C.muted}; text-decoration:none;">${BIZ.email}</a>
              </p>
              <p style="color:#b0b8c4; font-size:11px; margin:6px 0 0;">
                © ${new Date().getFullYear()} ${BIZ.name} All rights reserved.
              </p>
              ${BIZ.mailingAddress ? `<p style="color:#b0b8c4; font-size:11px; margin:6px 0 0;">${BIZ.mailingAddress}</p>` : ''}
              ${optOut ? `<p style="color:#b0b8c4; font-size:11px; margin:6px 0 0;"><a href="${optOut}" style="color:#b0b8c4;">Stop these emails</a></p>` : ''}
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function detailRow(label: string, value: string): string {
  return `
  <tr>
    <td style="padding:6px 0; color:${C.muted}; font-size:13px; width:120px; vertical-align:top;">${label}</td>
    <td style="padding:6px 0; color:${C.ink}; font-size:13px; font-weight:500;">${value}</td>
  </tr>`
}

// ── Photo report (sent to the client when the cleaner finishes) ──────────────

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export async function sendPhotoReportEmail(bookingId: string) {
  const d  = await fetchEmailData(bookingId)
  const db = getSupabaseAdmin()

  const { data: rows } = await db
    .from('booking_photos')
    .select('storage_path, uploaded_at')
    .eq('booking_id', bookingId)
    .order('uploaded_at', { ascending: true })

  // Signed links last 7 days; the photos stay on file for the admin.
  const photos = (await Promise.all(
    (rows ?? []).map(async r => {
      const { data } = await db.storage.from('booking-photos').createSignedUrl(r.storage_path, 60 * 60 * 24 * 7)
      return data?.signedUrl ?? null
    })
  )).filter((u): u is string => !!u)

  const { CRISP_STANDARD, GUARANTEE } = await import('@config/content/home')

  const photoHtml = photos.map(url => `
    <tr><td style="padding:0 0 12px;">
      <a href="${url}"><img src="${url}" width="512" alt="Photo from your clean"
         style="display:block; width:100%; max-width:512px; height:auto; border-radius:6px; border:1px solid ${C.surfaceDeep};"></a>
    </td></tr>`).join('')

  const standardHtml = CRISP_STANDARD.map(r => `
    <p style="margin:0 0 4px; font-size:14px; color:${C.ink}; font-weight:600;">✓ &nbsp;${esc(r.room)}</p>
    <p style="margin:0 0 12px; font-size:13px; color:${C.inkSoft}; line-height:1.6;">${r.tasks.map(esc).join(' · ')}</p>`).join('')

  const html = emailShell({
    preheader: `Your home is done, ${d.firstName}. Here's how it looks.`,
    body: `
      <h1 style="font-family:Georgia,serif; font-size:28px; color:${C.primary}; margin:0 0 8px; font-weight:400;">
        Your home is crisp, ${esc(d.firstName)}.
      </h1>
      <p style="color:${C.inkSoft}; font-size:15px; margin:0 0 24px; line-height:1.6;">
        Here is your photo report from ${esc(d.formattedDate)} at ${esc(d.address)}.
        Your cleaner checked every room against the Crisp Standard before leaving. The photo links work for 7 days, so save any you want to keep.
      </p>
      ${photos.length ? `<table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">${photoHtml}</table>` : ''}
      <table width="100%" cellpadding="0" cellspacing="0" style="background:${C.surface}; border-radius:8px; margin-bottom:24px;">
        <tr><td style="padding:20px 24px;">
          <p style="margin:0 0 12px; font-size:11px; text-transform:uppercase; letter-spacing:0.1em; color:${C.muted};">The Crisp Standard</p>
          ${standardHtml}
        </td></tr>
      </table>
      <p style="color:${C.ink}; font-size:14px; line-height:1.7; margin:0 0 8px;">
        <strong>Something not right?</strong> Reply to this email or call ${esc(BIZ.phoneDisplay)}. ${esc(GUARANTEE)}
      </p>
      <p style="color:${C.inkSoft}; font-size:14px; line-height:1.7;">Thank you for choosing ${BIZ.name}.</p>
    `,
  })

  await resend().emails.send({
    from:    FROM,
    to:      d.customerEmail,
    replyTo: BIZ.email,
    subject: `Your photo report: your home is crisp`,
    html,
  })
}

// ── Cleaner job notice (sent when a cleaner is assigned) ─────────────────────

export async function sendCleanerJobEmail(bookingId: string, cleaner: { name: string; email: string }, link: string) {
  const d = await fetchEmailData(bookingId)
  const extras = d.addons.map(a => esc(a.label)).join(', ') || 'None'
  const html = emailShell({
    preheader: `New job: ${d.formattedDate}, ${d.arrivalLabel}`,
    body: `
      <h1 style="font-family:Georgia,serif; font-size:26px; color:${C.primary}; margin:0 0 8px; font-weight:400;">
        New job, ${esc(cleaner.name.split(' ')[0])}
      </h1>
      <p style="color:${C.ink}; font-size:15px; line-height:1.7; margin:0 0 20px;">
        <strong>${esc(d.formattedDate)}</strong>, arrive ${esc(d.arrivalLabel)}<br>
        ${esc(d.address)}<br>
        ${esc(d.sizeBandLabel)} · ${esc(d.frequencyLabel)}<br>
        Extras: ${extras}
      </p>
      <p style="color:${C.inkSoft}; font-size:14px; line-height:1.7; margin:0 0 20px;">
        When you finish, open your job page, add a photo of each room, and tap <strong>Send photo report</strong>.
        The client gets it right away.
      </p>
      <p><a href="${link}" style="display:inline-block; background:${C.accent}; color:${C.primary}; text-decoration:none;
            font-size:15px; font-weight:600; padding:14px 28px; border-radius:6px;">Open job page</a></p>
    `,
  })
  await resend().emails.send({ from: FROM, to: cleaner.email, subject: `New Crisp job: ${d.formattedDate}`, html })
}

// ── Follow-ups: leads, unfinished bookings, rebooking ────────────────────────
// Honest urgency only: no fake deadlines or "spots left". Every one carries an
// opt-out link and stops the moment the person books.

function followupEmail(opts: {
  first: string; heading: string; paras: string[]; cta?: { label: string; href: string }; signoff?: boolean
}) {
  const p = opts.paras.map(t => `<p style="color:${C.inkSoft}; font-size:15px; margin:0 0 16px; line-height:1.65;">${t}</p>`).join('')
  const cta = opts.cta ? `
      <table width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 20px;"><tr><td align="center">
        <a href="${opts.cta.href}" style="display:inline-block; background:${C.accent}; color:${C.primary}; text-decoration:none;
           font-size:15px; font-weight:600; padding:14px 32px; border-radius:6px;">${opts.cta.label}</a>
      </td></tr></table>` : ''
  return `
      <h1 style="font-family:Georgia,serif; font-size:26px; color:${C.primary}; margin:0 0 16px; font-weight:400;">${opts.heading}</h1>
      ${p}${cta}
      ${opts.signoff ? `<p style="color:${C.inkSoft}; font-size:15px; margin:0; line-height:1.65;">Chika<br>Founder, ${BIZ.name}<br>${BIZ.phoneDisplay}</p>` : ''}`
}

const OFFER_LINE = 'Your first clean includes the inside of your oven and fridge, free.'
const GUARANTEE_LINE = 'If any room is not right, we re-clean it within 48 hours. Still not right? That clean is free.'

export type FollowupKind = 'lead1' | 'lead2' | 'abandoned2' | 'abandoned3' | 'rebook'

export async function sendFollowupEmail(kind: FollowupKind, to: { email: string; name: string; customQuote?: boolean }) {
  const first = esc(to.name.split(' ')[0] || 'there')
  const book = { label: 'See my price', href: `${BRAND_URL}/book` }
  const reply = 'Just reply to this email or call ' + BIZ.phoneDisplay + '.'
  let subject = ''
  let body = ''

  switch (kind) {
    case 'lead1':
      subject = `Any questions, ${first}?`
      body = followupEmail({ first, heading: `Any questions I can answer, ${first}?`, paras: to.customQuote ? [
        'Thanks again for reaching out. Larger homes get a custom quote, and I want to get yours right.',
        `If it helps, reply with a good time for a quick walkthrough call, or any details about the home. ${OFFER_LINE}`,
        GUARANTEE_LINE,
      ] : [
        'Thanks again for reaching out. Most people want to know two things: the exact price, and what happens if something is missed.',
        `Your exact price is online, no callback needed. ${OFFER_LINE}`,
        `${GUARANTEE_LINE} ${reply}`,
      ], cta: to.customQuote ? undefined : book, signoff: true })
      break
    case 'lead2':
      subject = 'Last note from Crisp'
      body = followupEmail({ first, heading: `One last note, ${first}`, paras: [
        "I don't want to crowd your inbox, so this is my last follow-up.",
        `Whenever you're ready, ${to.customQuote ? 'reply here and I will send your quote' : 'your price and open times are online'}. You get a photo report after every clean, so you can see the result even when you're not home.`,
      ], cta: to.customQuote ? undefined : book, signoff: true })
      break
    case 'abandoned2':
      subject = 'Your clean is one step away'
      body = followupEmail({ first, heading: `Still want that clean, ${first}?`, paras: [
        'You were one step from booking yesterday. Your price is the same flat rate it was then.',
        `${OFFER_LINE} ${GUARANTEE_LINE}`,
        `Something not working on the booking page? ${reply}`,
      ], cta: { label: 'Finish booking', href: `${BRAND_URL}/book` }, signoff: true })
      break
    case 'abandoned3':
      subject = 'Last note from Crisp'
      body = followupEmail({ first, heading: `One last note, ${first}`, paras: [
        "This is my last reminder about the booking you started. If the timing wasn't right, no problem.",
        `When you're ready, it takes about two minutes. ${OFFER_LINE}`,
      ], cta: { label: 'Book my clean', href: `${BRAND_URL}/book` }, signoff: true })
      break
    case 'rebook':
      subject = `Ready for the next clean, ${first}?`
      body = followupEmail({ first, heading: `Ready for the next one, ${first}?`, paras: [
        "It's been about two weeks since your deep clean. That's usually when a home starts to need it again.",
        'A Crisp Membership keeps it there: the same cleaner whenever possible, your price locked for 12 months, one extra detail task every visit, and a photo report each time. No contract.',
        `Every-2-weeks visits start at $${siteConfig.services.sizeBands[0].rates.biweekly}. ${reply}`,
      ], cta: { label: 'Start a membership', href: `${BRAND_URL}/book` }, signoff: true })
      break
  }

  const html = emailShell({ preheader: subject, body, optOut: optOutUrl(to.email) })
  await resend().emails.send({ from: FROM, to: to.email, replyTo: BIZ.email, subject, html })
}
