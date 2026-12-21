import test from 'node:test'
import assert from 'node:assert/strict'
import { articles, categories, courses } from '../src/data/mock/content.js'
import { allRoutePaths, canonicalUrl, createSitemap, indexablePaths, isPublished } from '../src/seo/site.js'
import { buildPageHead, renderHeadHtml } from '../src/seo/head.js'

const editorialPaths = ['/', '/categorias', '/cursos', '/categoria/inteligencia-artificial', '/categoria/programacion',
  '/informacion/sobre-nosotros', '/informacion/contacto', '/informacion/privacidad', '/informacion/cookies', '/informacion/terminos', '/informacion/afiliados']

test('el sitemap incluye las páginas editoriales y excluye el contenido de demostración y los filtros', () => {
  assert.deepEqual(indexablePaths({ articles, categories, courses }), editorialPaths)
  const sitemap = createSitemap({ articles, categories, courses })
  assert.match(sitemap, /<loc>https:\/\/dondeaprender\.com\/<\/loc>/)
  assert.doesNotMatch(sitemap, /<loc>[^<]*(?:\/blog|\/curso\/|\?)/)
})

test('solo el contenido aprobado explícitamente se incluye en el sitemap', () => {
  const content = {
    categories: [{ slug: 'programacion' }],
    courses: [{ slug: 'curso real', category: 'programacion', isDemo: false }, { slug: 'sin-aprobar', category: 'programacion' }],
    articles: [{ slug: 'articulo', category: 'programacion', isDemo: true }],
  }
  const paths = indexablePaths(content)
  assert.ok(paths.includes('/curso/curso%20real'))
  assert.ok(!paths.includes('/curso/sin-aprobar'))
  assert.ok(!paths.includes('/blog'))
  assert.equal(isPublished({}), false)
  assert.match(createSitemap(content), /\/curso\/curso%20real/)
})

test('el sitemap funciona sin cursos ni artículos', () => {
  const paths = indexablePaths({ categories, courses: [], articles: [] })
  assert.deepEqual(paths, editorialPaths)
  assert.deepEqual(allRoutePaths({ categories, courses: [], articles: [] }), [...editorialPaths, '/blog'])
})

test('las URLs canónicas usan HTTPS, dominio principal y sin barra final', () => {
  assert.equal(canonicalUrl('/'), 'https://dondeaprender.com/')
  assert.equal(canonicalUrl('/categorias/'), 'https://dondeaprender.com/categorias')
})

test('los metadatos incluyen canonical, Open Graph y JSON-LD válido', () => {
  const head = buildPageHead({ title: 'Prueba', description: 'Descripción', pathname: '/cursos', breadcrumbs: [{ name: 'Inicio', path: '/' }, { name: 'Cursos', path: '/cursos' }] })
  const html = renderHeadHtml(head)
  assert.match(html, /<link rel="canonical" href="https:\/\/dondeaprender\.com\/cursos" \/>/)
  assert.match(html, /property="og:image" content="https:\/\/dondeaprender\.com\/images\/og\/dondeaprender-og\.png"/)
  const json = JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>(.*)<\/script>/)[1])
  assert.equal(json['@context'], 'https://schema.org')
  assert.ok(json['@graph'].some((node) => node['@type'] === 'BreadcrumbList'))
  const noindex = buildPageHead({ title: 'Demo', pathname: '/blog/x', noindex: true })
  assert.ok(noindex.metas.some(([, name, content]) => name === 'robots' && content === 'noindex, follow'))
})
