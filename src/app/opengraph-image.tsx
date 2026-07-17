import { ImageResponse } from 'next/og'
import { siteConfig } from '@config/site.config'

const { business, branding, seo } = siteConfig
const C = branding.colors

export const runtime = 'edge'
export const alt     = `${business.name} — ${seo.titleDefault}`
export const size    = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(160deg, ${C.primary} 0%, ${C.primaryDeep} 100%)`,
          position: 'relative',
          fontFamily: 'Georgia, serif',
        }}
      >
        {/* Subtle dot-grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.04,
            backgroundImage: `radial-gradient(circle at 1px 1px, ${C.accentSoft} 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }}
        />

        {/* Location pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.18)',
            borderRadius: '100px',
            padding: '8px 20px',
            marginBottom: '32px',
          }}
        >
          <span style={{ color: C.accent, fontSize: 16, letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'system-ui, sans-serif' }}>
            {business.serviceAreaLabel}
          </span>
        </div>

        {/* Wordmark */}
        <div
          style={{
            fontSize: 72,
            color: C.paper,
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            marginBottom: 16,
            fontWeight: 400,
          }}
        >
          {business.name}
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 28,
            color: C.accent,
            fontStyle: 'italic',
            marginBottom: 40,
          }}
        >
          &ldquo;{business.tagline}&rdquo;
        </div>

        {/* Descriptor */}
        <div
          style={{
            fontSize: 20,
            color: C.accentSoft,
            opacity: 0.85,
            fontFamily: 'system-ui, sans-serif',
            fontStyle: 'normal',
            maxWidth: 560,
            textAlign: 'center',
            lineHeight: 1.5,
          }}
        >
          {seo.ogDescriptor}
        </div>
      </div>
    ),
    { ...size }
  )
}
