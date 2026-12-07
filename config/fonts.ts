/**
 * Brand fonts. next/font requires static imports, so this is the ONE file you
 * edit when a client wants different fonts: change the import + loader calls,
 * keep the `variable` names exactly as-is — globals.css and every component
 * reference --font-display-src / --font-body-src.
 */
import { Fraunces, Outfit } from 'next/font/google'

export const displayFont = Fraunces({
  variable: '--font-display-src',
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz', 'SOFT'], // optical sizing: finer detail at display sizes
  display: 'swap',
})

export const bodyFont = Outfit({
  variable: '--font-body-src',
  subsets: ['latin'],
  display: 'swap',
})
