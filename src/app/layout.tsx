import type { Metadata } from "next";
import Script from "next/script";
import { siteConfig } from "@config/site.config";
import { displayFont, bodyFont } from "@config/fonts";
import "./globals.css";
import { jsonLd, localBusinessSchema } from "@/lib/seo";

const { business, branding, seo, integrations } = siteConfig;

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: seo.titleDefault,
    template: seo.titleTemplate,
  },
  description: seo.description,
  keywords: [...seo.keywords],
  authors: [{ name: business.name, url: business.siteUrl }],
  creator: business.name,
  openGraph: {
    type:        "website",
    locale:      business.locale,
    url:         business.siteUrl,
    siteName:    business.name,
    title:       seo.titleDefault,
    description: seo.ogDescription,
    images: [
      {
        url:    "/opengraph-image",
        width:  1200,
        height: 630,
        alt:    `${business.name} — ${business.tagline}`,
      },
    ],
  },
  twitter: {
    card:        "summary_large_image",
    title:       seo.titleDefault,
    description: seo.description,
    images:      ["/opengraph-image"],
  },
  robots: {
    index:          true,
    follow:         true,
    googleBot: {
      index:               true,
      follow:              true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet":       -1,
    },
  },
  icons: {
    icon:    "/favicon.ico",
    apple:   "/apple-touch-icon.png",
  },
};

// Brand colors flow to Tailwind through these vars (see globals.css @theme).
const brandVars = {
  "--brand-primary":      branding.colors.primary,
  "--brand-primary-deep": branding.colors.primaryDeep,
  "--brand-accent":       branding.colors.accent,
  "--brand-accent-soft":  branding.colors.accentSoft,
  "--brand-surface":      branding.colors.surface,
  "--brand-surface-deep": branding.colors.surfaceDeep,
  "--brand-ink":          branding.colors.ink,
  "--brand-ink-soft":     branding.colors.inkSoft,
  "--brand-muted":        branding.colors.muted,
  "--brand-paper":        branding.colors.paper,
} as React.CSSProperties;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const gads = integrations.googleAds;

  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} h-full`}
      style={brandVars}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(localBusinessSchema()) }}
        />
        {children}
        {gads && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gads.id}`}
              strategy="afterInteractive"
            />
            <Script id="gtag-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gads.id}');
              `}
            </Script>
          </>
        )}
        {integrations.ga4Id && (
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${integrations.ga4Id}');
            `}
          </Script>
        )}
        {integrations.metaPixelId && (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`
              !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
              n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
              document,'script','https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${integrations.metaPixelId}');
              fbq('track', 'PageView');
            `}
          </Script>
        )}
      </body>
    </html>
  );
}
