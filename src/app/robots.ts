import type { MetadataRoute } from 'next'
import { siteConfig } from '@config/site.config'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Private or per-customer pages: nothing for search engines here.
      disallow: ['/admin', '/api/', '/booking/', '/job/'],
    },
    sitemap: `${siteConfig.business.siteUrl}/sitemap.xml`,
    host: siteConfig.business.siteUrl,
  }
}
