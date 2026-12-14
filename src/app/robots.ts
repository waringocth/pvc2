import { MetadataRoute } from 'next'

// TODO: Replace with the actual production domain or set NEXT_PUBLIC_SITE_URL in your environment variables
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.avrupapvc.com'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/', // Bütün arama motoru botlarına ve Ads botlarına izin verilir
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
