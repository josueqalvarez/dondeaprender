import test from 'node:test'
import assert from 'node:assert/strict'
import { articles, categories, courses } from '../src/data/mock/content.js'
import { canonicalUrl, createSitemap, indexablePaths, isPublished } from '../src/seo/site.js'

test('el sitemap excluye el contenido de demostración y los filtros', () => {
  assert.deepEqual(indexablePaths({ articles, categories, courses }), ['/', '/categorias'])
  const sitemap = createSitemap({ articles, categories, courses })
  assert.match(sitemap, /<loc>https:\/\/dondeaprender\.com\/<\/loc>/)
  assert.doesNotMatch(sitemap, /<loc>[^<]*(?:\/blog\/|\/curso\/|\?)/)
})

test('solo el contenido aprobado explícitamente se incluye en el sitemap', () => {
  const content = {
    categories: [{ slug: 'programacion' }],
    courses: [{ slug: 'curso real', category: 'programacion', isDemo: false }, { slug: 'sin-aprobar', category: 'programacion' }],
    articles: [{ slug: 'articulo', category: 'programacion', isDemo: true }],
  }
  assert.deepEqual(indexablePaths(content), ['/', '/categorias', '/cursos', '/categoria/programacion', '/curso/curso%20real'])
  assert.equal(isPublished({}), false)
  assert.match(createSitemap(content), /\/curso\/curso%20real/)
})

test('las URLs canónicas usan HTTPS, dominio principal y sin barra final', () => {
  assert.equal(canonicalUrl('/'), 'https://dondeaprender.com/')
  assert.equal(canonicalUrl('/categorias/'), 'https://dondeaprender.com/categorias')
})
