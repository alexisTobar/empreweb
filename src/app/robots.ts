import { MetadataRoute } from 'next'
import { SITIO } from '@/lib/sitio'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/', // Aquí puedes bloquear carpetas que no quieras que se vean
    },
    sitemap: `${SITIO}/sitemap.xml`,
  }
}