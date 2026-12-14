/*
 * Page metadata. The Next.js site gave every page the same title and
 * description from app/layout.tsx; each page now gets its own title, a
 * canonical URL and Open Graph tags, with the same description.
 */

export const siteName = 's1 - devsForFun'
export const siteUrl = 'https://s1.devsforfun.com'

export const defaultDescription =
  's1 - devsForFun is a cool place for everyone who wants to be a developer or already are a developer. We got blogs, podcasts, and a discord community for developers, technical founders, and anyone interested in creating their own software to solve peoblems, have fun, or both! Welcome aboard so.. *ahem* developer!'

export interface Seo {
  title: string
  description: string
  /** Path on s1.devsforfun.com, e.g. /about. Omit for pages that shouldn't have one (404). */
  path?: string
  robots?: string
}

export function pageTitle(title?: string) {
  return title ? `${title} - ${siteName}` : siteName
}

export function absoluteUrl(path: string) {
  return path === '/' ? `${siteUrl}/` : `${siteUrl}${path}`
}
