import { MetadataRoute } from 'next'
import { SITIO } from '@/lib/sitio'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITIO

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/privacidad`,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ]
}