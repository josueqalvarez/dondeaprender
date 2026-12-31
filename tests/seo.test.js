import test from 'node:test'
import assert from 'node:assert/strict'
import { allRoutePaths, canonicalUrl, createSitemap, indexablePaths, isPublished, withSlash } from '../src/seo/site.js'
import { existsSync } from 'node:fs'
import { categoryGuides, home } from '../src/content/editorial.js'
import { featuredArticle, fetchContent } from '../src/services/contentQueries.js'
import { formatPrice } from '../src/components/courses/formatPrice.js'
import { articleNode, buildPageHead, renderHeadHtml } from '../src/seo/head.js'
import { extractFaq, groupFaq, headingId, parseProse, plainText, readingMinutes, splitLead } from '../src/components/common/parseProse.js'

const categories = [{ slug: 'inteligencia-artificial' }, { slug: 'programacion' }]
const courses = [{ slug: 'curso-borrador', category: 'programacion', isDemo: true }]
const articles = [{ slug: 'articulo-borrador', category: 'programacion', isDemo: true }]

const editorialPaths = ['/', '/categorias', '/cursos', '/categoria/inteligencia-artificial', '/categoria/programacion',
  '/informacion/sobre-nosotros', '/informacion/contacto', '/informacion/privacidad', '/informacion/cookies', '/informacion/terminos']

test('el sitemap incluye las páginas editoriales y excluye los borradores y los filtros', () => {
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
  assert.match(createSitemap(content), /\/curso\/curso%20real\/</)
})

test('el sitemap funciona sin cursos ni artículos', () => {
  const paths = indexablePaths({ categories, courses: [], articles: [] })
  assert.deepEqual(paths, editorialPaths)
  assert.deepEqual(allRoutePaths({ categories, courses: [], articles: [] }), [...editorialPaths, '/blog'])
})

test('una categoría sin guía editorial se prerenderiza pero no entra en el sitemap', () => {
  const content = { categories: [...categories, { slug: 'sin-guia' }], courses: [], articles: [] }
  assert.ok(!indexablePaths(content).includes('/categoria/sin-guia'))
  assert.ok(allRoutePaths(content).includes('/categoria/sin-guia'))
})

test('cada guía de categoría tiene los bloques que muestra la página y sus imágenes', () => {
  for (const [slug, guide] of Object.entries(categoryGuides)) {
    for (const key of ['name', 'summary', 'title', 'intro', 'definition', 'concepts', 'path', 'resources', 'articlesTitle', 'coursesTitle', 'coursesText']) assert.ok(guide[key], `${slug}: falta ${key}`)
    assert.ok(guide.meta.title && guide.meta.description.length <= 160, `${slug}: metadatos`)
    assert.ok(guide.faq.length && guide.resources.items.every((item) => item.href.startsWith('https://')), `${slug}: preguntas o recursos`)
    for (const src of [guide.image?.src, guide.og, ...(guide.goals?.items || []).map((item) => item.image?.src)]) assert.ok(src && existsSync(new URL(`../public${src}`, import.meta.url)), `${slug}: no existe ${src}`)
  }
})

test('la portada apunta a «dónde aprender» sin pasarse de largo', () => {
  assert.match(home.meta.title, /^Dónde aprender/)
  assert.ok(home.meta.title.length <= 60 && home.meta.description.length <= 160)
})

test('las URLs canónicas usan HTTPS, dominio principal y barra final', () => {
  assert.equal(canonicalUrl('/'), 'https://dondeaprender.com/')
  assert.equal(canonicalUrl('/categorias'), 'https://dondeaprender.com/categorias/')
  assert.equal(canonicalUrl('/categorias/'), 'https://dondeaprender.com/categorias/')
  assert.equal(withSlash('/cursos?q=a/b#c'), '/cursos/?q=a/b#c')
  assert.equal(withSlash('/#ruta'), '/#ruta')
})

test('los metadatos incluyen canonical, Open Graph y JSON-LD válido', () => {
  const head = buildPageHead({ title: 'Prueba', description: 'Descripción', pathname: '/cursos', breadcrumbs: [{ name: 'Inicio', path: '/' }, { name: 'Cursos', path: '/cursos' }] })
  const html = renderHeadHtml(head)
  assert.match(html, /<link rel="canonical" href="https:\/\/dondeaprender\.com\/cursos\/" \/>/)
  assert.match(html, /property="og:image" content="https:\/\/dondeaprender\.com\/images\/og\/dondeaprender-og\.png"/)
  const json = JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>(.*)<\/script>/)[1])
  assert.equal(json['@context'], 'https://schema.org')
  assert.ok(json['@graph'].some((node) => node['@type'] === 'BreadcrumbList'))
  const noindex = buildPageHead({ title: 'Demo', pathname: '/blog/x', noindex: true })
  assert.ok(noindex.metas.some(([, name, content]) => name === 'robots' && content === 'noindex, follow'))
})

test('el contenido de Supabase se adapta y solo se piden filas publicadas', async () => {
  const tables = {
    categories: [{ id: 1, slug: 'programacion', name: 'Programación', image_url: null, icon: null }],
    courses: [{ slug: 'curso', image_url: '/c.png', duration_hours: 12, affiliate_url: null, category: { slug: 'programacion', name: 'Programación' } }],
    articles: [{ slug: 'articulo', image_url: null, published_at: null, created_at: '2026-12-21T03:57:09+00:00', category: null }],
  }
  const filters = []
  const client = { from(table) {
    const query = { select: () => query, order: () => query, eq: (...filter) => { filters.push([table, ...filter]); return query }, then: (resolve) => resolve({ data: tables[table], error: null }) }
    return query
  } }
  const content = await fetchContent(client)
  assert.deepEqual(filters, [['categories', 'is_active', true], ['courses', 'status', 'published'], ['articles', 'status', 'published']])
  assert.equal(content.courses[0].category, 'programacion')
  assert.equal(content.courses[0].hours, 12)
  assert.equal(content.articles[0].date, '2026-12-21')
  assert.equal(content.articles[0].category, null)
  assert.ok(indexablePaths(content).includes('/curso/curso') && indexablePaths(content).includes('/blog/articulo'))
})

test('el precio admite cursos gratuitos, sin precio y con moneda no válida', () => {
  assert.equal(formatPrice(null, 'USD'), null)
  assert.equal(formatPrice(0, 'USD'), 'Gratis')
  assert.match(formatPrice(19.99, 'EUR'), /19,99/)
  assert.equal(formatPrice(20, 'dólares'), '20 dólares')
})

test('el formato de los artículos reconoce cada tipo de bloque', () => {
  const text = [
    '## Título\nPárrafo con **negrita**.', '- a\n- b', '1. uno\n2. dos', '| A | B |\n|---|---|\n| 1 | 2 |',
    '> **Curso**\n>\n> - punto\n>\n> [Ver temario](https://x.com/?a=1&b=2 "afiliado")', '[Normal](/cursos)',
  ].join('\n\n')
  assert.deepEqual(parseProse(text), [
    { type: 'h2', text: 'Título' }, { type: 'p', text: 'Párrafo con **negrita**.' },
    { type: 'ul', items: ['a', 'b'] }, { type: 'ol', items: ['uno', 'dos'] },
    { type: 'table', head: ['A', 'B'], rows: [['1', '2']] },
    { type: 'aside', blocks: [{ type: 'p', text: '**Curso**' }, { type: 'ul', items: ['punto'] }, { type: 'cta', label: 'Ver temario', href: 'https://x.com/?a=1&b=2' }] },
    { type: 'p', text: '[Normal](/cursos)' },
  ])
  assert.deepEqual(parseProse(null), [])
  assert.equal(plainText('**[a](/b)** y [c](https://x.com "afiliado")'), 'a y c')
})

test('el código de los artículos conserva líneas en blanco y almohadillas', () => {
  assert.deepEqual(parseProse('Antes\n\n```python\na = 1\n\n## nota\nprint(a)\n```\n\nDespués\n\n```text\nb\n```'), [
    { type: 'p', text: 'Antes' }, { type: 'code', text: 'a = 1\n\n## nota\nprint(a)' }, { type: 'p', text: 'Después' }, { type: 'code', text: 'b' },
  ])
})

test('las preguntas frecuentes se agrupan con su respuesta', () => {
  const types = (text) => groupFaq(parseProse(text)).map((block) => block.type)
  const text = '## Uno\n\n### Sub\n\nA\n\n## Preguntas frecuentes sobre X\n\n### ¿1?\n\nR1\n\n- a\n- b\n\n### ¿2?\n\nR2\n\n## Fin\n\nB'
  assert.deepEqual(types(text), ['h2', 'h3', 'p', 'h2', 'faq', 'h2', 'p'])
  assert.deepEqual(extractFaq(text), [{ question: '¿1?', answer: 'R1 a b' }, { question: '¿2?', answer: 'R2' }])
})

test('los artículos admiten imágenes propias, anclas y respuesta inicial', () => {
  assert.deepEqual(parseProse('![Vela](/images/a.webp "Pie")\n\n![Vela](/images/a.webp)'), [
    { type: 'image', alt: 'Vela', src: '/images/a.webp', caption: 'Pie' }, { type: 'image', alt: 'Vela', src: '/images/a.webp', caption: undefined },
  ])
  assert.equal(headingId('1. ¿Qué **diseño** elegir?'), '1-que-diseno-elegir')
  assert.deepEqual(splitLead('Respuesta.\n\n## Uno\n\n## Dos'), ['Respuesta.\n\n', '## Uno\n\n## Dos'])
  assert.deepEqual(splitLead('Sin títulos'), ['Sin títulos', ''])
  assert.deepEqual(splitLead(null), ['', ''])
  assert.equal(readingMinutes('palabra '.repeat(660)), 3)
  assert.equal(readingMinutes(null), 1)
})

test('los artículos admiten videos de YouTube con enlace opcional a Instagram', () => {
  assert.deepEqual(parseProse('![Título](https://youtu.be/uCd4-_Dqo4 "https://www.instagram.com/reel/abc/")\n\n![Título](https://youtu.be/uCd4)'), [
    { type: 'video', title: 'Título', id: 'uCd4-_Dqo4', instagram: 'https://www.instagram.com/reel/abc/' }, { type: 'video', title: 'Título', id: 'uCd4', instagram: undefined },
  ])
  assert.equal(parseProse('![Título](https://otro.com/uCd4)')[0].type, 'p')
})

test('las preguntas frecuentes del artículo se extraen solo de su sección', () => {
  assert.deepEqual(extractFaq('## Otra\n\n### No\n\nx\n\n## Preguntas frecuentes sobre X\n\n### ¿Sí?\n\nUno [dos](/a).\n\nTres.\n\n## Fin\n\n### No\n\nx'), [{ question: '¿Sí?', answer: 'Uno dos. Tres.' }])
  assert.deepEqual(extractFaq(undefined), [])
})

test('el JSON-LD del artículo usa la organización cuando no hay autor', () => {
  const article = { slug: 'a', title: 'T', date: '2026-12-21', updated_at: '2026-12-22T00:00:00Z' }
  assert.equal(articleNode(article).author['@type'], 'Organization')
  assert.deepEqual(articleNode({ ...article, author: 'Ana' }).author, { '@type': 'Person', name: 'Ana' })
  assert.equal(articleNode(article).mainEntityOfPage['@id'], 'https://dondeaprender.com/blog/a/#webpage')
})

test('el destacado del blog es el más visto y, sin visitas, el último publicado', () => {
  const [last, old] = [{ slug: 'ultimo' }, { slug: 'antiguo' }]
  assert.equal(featuredArticle([last, old]), last)
  assert.equal(featuredArticle([last, { ...old, views: 5 }]).slug, 'antiguo')
  assert.equal(featuredArticle([]), undefined)
})
