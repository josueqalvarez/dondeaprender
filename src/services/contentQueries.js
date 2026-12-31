/**
 * Consultas a Supabase. Reciben el cliente para poder usarse tanto en el
 * navegador (contentService) como al compilar (vite.config.js).
 */
import { plainText } from '../components/common/parseProse.js'

const PUBLISHED = 'published'

export function mapCategory(row) {
  return { ...row, image: row.image_url }
}

function mapEntry({ category, ...row }) {
  return {
    ...row,
    category: category?.slug ?? null,
    categoryName: category?.name ?? null,
    image: row.image_url,
    // Solo se consultan filas publicadas (ver isPublished en src/seo/site.js).
    isDemo: false,
  }
}

/** Descripción sin marcas de formato, para tarjetas y metadatos. */
function summarize(text) {
  return plainText((text || '').replace(/^!\[.*$/gm, '')).replace(/^(?:(?:#{2,3}|-|>|\d{1,2}\.) )+/gm, '').replace(/\|[\s:|-]*/g, ' ').replace(/\s+/g, ' ').trim()
}

export function mapCourse(row) {
  return { ...mapEntry(row), summary: summarize(row.description), hours: row.duration_hours, affiliateUrl: row.affiliate_url }
}

export function mapArticle(row) {
  return { ...mapEntry(row), date: (row.published_at || row.created_at).slice(0, 10) }
}

/**
 * Artículo destacado del blog: el más visto según `articles.views` o, mientras
 * no haya visitas registradas, el último publicado (la lista llega ordenada).
 */
export function featuredArticle(articles) {
  return articles.reduce((best, article) => (article.views || 0) > (best.views || 0) ? article : best, articles[0])
}

async function rows(query) {
  const { data, error } = await query
  if (error) throw error
  return data
}

const publishedRows = (client, table) => rows(client
  .from(table)
  .select('*, category:categories(slug, name)')
  .eq('status', PUBLISHED)
  .order('published_at', { ascending: false, nullsFirst: false })
  .order('id', { ascending: false }))

export async function fetchContent(client) {
  const [categories, courses, articles] = await Promise.all([
    rows(client.from('categories').select('*').eq('is_active', true).order('name')),
    publishedRows(client, 'courses'),
    publishedRows(client, 'articles'),
  ])
  return {
    categories: categories.map(mapCategory),
    courses: courses.map(mapCourse),
    articles: articles.map(mapArticle),
  }
}
