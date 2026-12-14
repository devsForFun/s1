// @ts-check
import { defineConfig, fontProviders } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

/*
 * s1.devsforfun.com on Astro, built to static HTML and served by Cloudflare
 * Workers static assets (an assets-only Worker; see wrangler.jsonc), the same
 * setup as devsforfun.com and the charan.dev sites.
 *
 * URLs keep the shape the Next.js site had: no trailing slash, /about,
 * /curriculum, /hall-of-fame and /hall-of-fame/<username>. `build.format:
 * 'file'` writes about.html and hall-of-fame/<username>.html, which Cloudflare
 * serves at the extensionless URL.
 */
export default defineConfig({
  site: 'https://s1.devsforfun.com',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  // Next's <Link> prefetched every internal link as it scrolled into view.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  // Manrope, self-hosted at build time with a metric-matched fallback, as
  // next/font did. It is a variable font; the site uses 400 to 800.
  fonts: [
    {
      name: 'Manrope',
      cssVariable: '--font-manrope',
      provider: fontProviders.google(),
      weights: ['400 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
