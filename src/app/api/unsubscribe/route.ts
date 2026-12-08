import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { verifyOptOutToken } from '@/lib/jobLink'
import { siteConfig } from '@config/site.config'

function page(message: string, status = 200) {
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${siteConfig.business.name}</title></head>
<body style="font-family:system-ui,sans-serif;background:#f3f5f2;color:#2b2b2b;display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0;padding:24px">
<div style="max-width:420px;text-align:center"><h1 style="font-family:Georgia,serif;font-weight:400;color:#1a2b4a">${message}</h1>
<p style="color:#5e6470">Questions? <a href="mailto:${siteConfig.business.email}" style="color:#1a2b4a">${siteConfig.business.email}</a></p></div></body></html>`
  return new NextResponse(html, { status, headers: { 'content-type': 'text/html; charset=utf-8' } })
}

// GET shows a confirm button (mail scanners prefetch links; they must not opt people out).
export async function GET(req: NextRequest) {
  const e = req.nextUrl.searchParams.get('e') ?? ''
  const t = req.nextUrl.searchParams.get('t') ?? ''
  if (!verifyOptOutToken(e, t)) return page('This link is not valid.', 400)
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${siteConfig.business.name}</title></head>
<body style="font-family:system-ui,sans-serif;background:#f3f5f2;color:#2b2b2b;display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0;padding:24px">
<form method="post" style="max-width:420px;text-align:center"><h1 style="font-family:Georgia,serif;font-weight:400;color:#1a2b4a">Stop follow-up emails?</h1>
<p style="color:#5e6470">You will still get emails about any clean you book.</p>
<input type="hidden" name="e" value="${e.replace(/"/g, '&quot;')}"><input type="hidden" name="t" value="${t.replace(/"/g, '&quot;')}">
<button style="background:#9eaa8f;color:#1a2b4a;border:0;border-radius:6px;padding:12px 28px;font-weight:600;font-size:15px;cursor:pointer">Stop these emails</button></form></body></html>`
  return new NextResponse(html, { headers: { 'content-type': 'text/html; charset=utf-8' } })
}

export async function POST(req: NextRequest) {
  const form = await req.formData()
  const e = String(form.get('e') ?? '').toLowerCase()
  const t = String(form.get('t') ?? '')
  if (!verifyOptOutToken(e, t)) return page('This link is not valid.', 400)
  await getSupabaseAdmin().from('email_optouts').upsert({ email: e })
  return page("Done. You won't get follow-up emails from us again.")
}
