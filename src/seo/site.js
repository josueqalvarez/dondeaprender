export const SITE_URL = 'https://dondeaprender.com'
export const SITE_NAME = 'dondeaprender.com'

export function isPublished(item) {
  return item?.isDemo === false
}

export function canonicalUrl(pathname) {
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  return `${SITE_URL}${path}`
}

export function indexablePaths({ categories, courses, articles }) {
  const publishedCourses = courses.filter(isPublished)
  const publishedArticles = articles.filter(isPublished)
  return [
    '/',
    '/categorias',
    ...(publishedCourses.length ? ['/cursos'] : []),
    ...(publishedArticles.length ? ['/blog'] : []),
    ...categories.filter((category) => [...publishedCourses, ...publishedArticles].some((item) => item.category === category.slug))
      .map((category) => `/categoria/${encodeURIComponent(category.slug)}`),
    ...publishedCourses.map((course) => `/curso/${encodeURIComponent(course.slug)}`),
    ...publishedArticles.map((article) => `/blog/${encodeURIComponent(article.slug)}`),
  ]
}

export function createSitemap(content) {
  const escapeXml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')
  const urls = indexablePaths(content).map((path) => `  <url><loc>${escapeXml(canonicalUrl(path))}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}
