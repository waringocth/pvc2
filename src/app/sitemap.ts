import { MetadataRoute } from 'next'
import { districtsData } from '@/lib/districts-data'
import { SERVICES } from '@/lib/constants'

// TODO: Replace with the actual production domain or set NEXT_PUBLIC_SITE_URL
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.avrupapvc.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    {
      url: `${BASE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 1,
    },
    {
      url: `${BASE_URL}/hakkimizda`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/hizmetlerimiz`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/iletisim`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
  ]

  const servicePages = SERVICES.map((s) => ({
    url: `${BASE_URL}/hizmetlerimiz/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const districtPages = districtsData.map(d => ({
    url: `${BASE_URL}/${d.slug}`,
    priority: 0.75,
    changeFrequency: "monthly" as const,
    lastModified: new Date(),
  }))

  return [...staticPages, ...servicePages, ...districtPages]
}
