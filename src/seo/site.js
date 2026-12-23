import { categoryGuides } from '../content/editorial.js'

export const SITE_URL = 'https://dondeaprender.com'
// Nombre de marca (se usa en títulos, Open Graph y datos estructurados).
export const SITE_NAME = 'dondeaprender'
export const SITE_DOMAIN = 'dondeaprender.com'
export const SITE_LOCALE = 'es_ES'
export const SITE_LANGUAGE = 'es'
export const SITE_DESCRIPTION = 'Guía independiente en español para aprender inteligencia artificial y programación: qué aprender, por dónde empezar y cómo elegir cursos y recursos.'
export const CONTACT_EMAIL = 'contacto@dondeaprender.com'
export const DEFAULT_OG_IMAGE = '/images/og/dondeaprender-og.png'
export const LOGO_URL = '/images/marca/dondeaprender-logo.png'

// Páginas informativas con contenido editorial completo (indexables).
export const INFORMATION_SLUGS = ['sobre-nosotros', 'contacto', 'privacidad', 'cookies', 'terminos', 'afiliados']

const categoryPath = (category) => `/categoria/${encodeURIComponent(category.slug)}`

export function isPublished(item) {
  return item?.isDemo === false
}

export function canonicalUrl(pathname) {
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  return `${SITE_URL}${path}`
}

export function absoluteUrl(path) {
  if (!path) return path
  return /^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`
}

/**
 * Rutas aptas para indexación. Las páginas editoriales (inicio, categorías,
 * catálogo e información) siempre se incluyen porque tienen contenido propio.
 * Una categoría sin guía editorial lleva noindex, así que tampoco entra.
 * Las fichas de cursos y los artículos solo entran cuando se publican
 * explícitamente (`isDemo: false`); el listado del blog, cuando hay al menos
 * un artículo publicado. Así el sitemap se adapta solo al añadir o retirar contenido.
 */
export function indexablePaths({ categories, courses, articles }) {
  const publishedCourses = courses.filter(isPublished)
  const publishedArticles = articles.filter(isPublished)
  return [
    '/',
    '/categorias',
    '/cursos',
    ...(publishedArticles.length ? ['/blog'] : []),
    ...categories.filter((category) => categoryGuides[category.slug]).map(categoryPath),
    ...INFORMATION_SLUGS.map((slug) => `/informacion/${slug}`),
    ...publishedCourses.map((course) => `/curso/${encodeURIComponent(course.slug)}`),
    ...publishedArticles.map((article) => `/blog/${encodeURIComponent(article.slug)}`),
  ]
}

/** Todas las rutas que deben prerenderizarse (indexables o no). */
export function allRoutePaths({ categories, courses, articles }) {
  return [...new Set([
    ...indexablePaths({ categories, courses, articles }),
    '/blog',
    ...categories.map(categoryPath),
    ...courses.map((course) => `/curso/${encodeURIComponent(course.slug)}`),
    ...articles.map((article) => `/blog/${encodeURIComponent(article.slug)}`),
  ])]
}

export function createSitemap(content) {
  const escapeXml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')
  const urls = indexablePaths(content).map((path) => `  <url><loc>${escapeXml(canonicalUrl(path))}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}
