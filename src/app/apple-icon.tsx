import { ImageResponse } from 'next/og'
import { siteConfig } from '@config/site.config'

const C = siteConfig.branding.colors

// Home-screen icon (replaces the missing /apple-touch-icon.png).
export const size        = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(160deg, ${C.primary} 0%, ${C.primaryDeep} 100%)`,
          color: C.accentSoft,
          fontFamily: 'Georgia, serif',
          fontStyle: 'italic',
          fontSize: 120,
        }}
      >
        C
      </div>
    ),
    size,
  )
}
