import type { APIRoute } from 'astro'

import { finishers } from '@/data/finishers'
import { absoluteUrl } from '@/lib/seo'

/* Every page on the site: the four top-level pages and one per finisher. */

const paths = ['/', '/about', '/curriculum', '/hall-of-fame', ...finishers.map((f) => `/hall-of-fame/${f.username}`)]

export const GET: APIRoute = () => {
  const urls = paths.map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`).join('\n')
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  )
}
