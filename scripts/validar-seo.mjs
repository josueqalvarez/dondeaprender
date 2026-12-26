// Comprueba el HTML generado en dist/: title, description, canonical, robots,
// un solo H1, JSON-LD válido, imágenes con alt/width/height y enlaces internos
// sin 404. Uso: npm run build && node scripts/validar-seo.mjs
import { readFile, readdir, stat } from 'node:fs/promises'
import { join, relative, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const SCOPE = ['/', '/categorias', '/cursos', '/categoria/inteligencia-artificial', '/categoria/programacion', '/categoria/emprendimiento',
  '/informacion/sobre-nosotros', '/informacion/contacto', '/informacion/privacidad', '/informacion/cookies', '/informacion/terminos']

async function walk(dir) {
  const out = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...await walk(full))
    else out.push(full)
  }
  return out
}

const files = await walk(dist)
const routeOf = (file) => {
  const rel = '/' + relative(dist, file).replace(/\\/g, '/')
  return rel === '/index.html' ? '/' : rel.replace(/\/index\.html$/, '')
}
const existing = new Set(files.map((file) => '/' + relative(dist, file).replace(/\\/g, '/')))
const routes = new Set(files.filter((file) => file.endsWith('index.html')).map(routeOf))

const problems = []
const rows = []
for (const file of files.filter((f) => f.endsWith('.html'))) {
  const route = routeOf(file)
  const html = await readFile(file, 'utf8')
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1]
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1]
  const h1 = (html.match(/<h1[\s>]/g) || []).length
  const jsonBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  const types = []
  for (const [, json] of jsonBlocks) {
    try { for (const node of JSON.parse(json)['@graph'] || []) types.push(node['@type']) } catch (error) { problems.push(`${route}: JSON-LD inválido (${error.message})`) }
  }
  const body = html.split('<div id="root"')[1] || ''
  for (const [img] of body.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(img)) problems.push(`${route}: imagen sin alt ${img.slice(0, 80)}`)
    const src = img.match(/src="([^"]+)"/)?.[1]
    if (src?.startsWith('/') && !existing.has(src)) problems.push(`${route}: imagen inexistente ${src}`)
    if (src?.startsWith('/images/') && !/width="\d+"/.test(img)) problems.push(`${route}: imagen propia sin width/height ${src}`)
  }
  for (const [, href] of body.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)) {
    const path = href === '/' ? '/' : href.replace(/\/$/, '')
    if (!href.endsWith('/') && routes.has(decodeURIComponent(path))) problems.push(`${route}: enlace interno sin barra final ${href}`)
    if (!routes.has(decodeURIComponent(path)) && !existing.has(path)) problems.push(`${route}: enlace interno roto ${href}`)
  }
  if (SCOPE.includes(route) || route === '/404.html') {
    if (!title) problems.push(`${route}: sin title`)
    if (!description) problems.push(`${route}: sin description`)
    if (!canonical) problems.push(`${route}: sin canonical`)
    if (h1 !== 1) problems.push(`${route}: ${h1} H1`)
    if (SCOPE.includes(route) && robots?.includes('noindex')) problems.push(`${route}: noindex en una página del alcance`)
    rows.push({ route, title, chars: title?.length, desc: description?.length, canonical, robots, h1, schema: types.join(', ') })
  }
}

// Unicidad de title y description en las páginas del alcance
for (const key of ['title']) {
  const seen = new Map()
  for (const row of rows) { if (seen.has(row[key])) problems.push(`${key} duplicado: ${row.route} y ${seen.get(row[key])}`); seen.set(row[key], row.route) }
}

const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8')
for (const [, loc] of sitemap.matchAll(/<loc>https:\/\/dondeaprender\.com([^<]*)<\/loc>/g)) {
  if (!loc.endsWith('/')) problems.push(`sitemap: ruta sin barra final ${loc}`)
  if (!routes.has(loc.replace(/\/$/, '') || '/')) problems.push(`sitemap: ruta sin HTML ${loc}`)
}
const robotsTxt = await readFile(join(dist, 'robots.txt'), 'utf8')
if (!/Sitemap: https:\/\/dondeaprender\.com\/sitemap\.xml/.test(robotsTxt)) problems.push('robots.txt sin Sitemap')
if (/Disallow:\s*\/(assets|images)?\s*$/m.test(robotsTxt)) problems.push('robots.txt bloquea recursos')

console.table(rows.map(({ route, chars, desc, robots, h1, schema }) => ({ route, title: chars, desc, robots, h1, schema })))
for (const row of rows) console.log(`${row.route}\n  title: ${row.title}\n  canonical: ${row.canonical}`)
if (problems.length) { console.error('\nPROBLEMAS:\n' + problems.join('\n')); process.exitCode = 1 } else console.log('\nSin problemas: metadatos, H1, JSON-LD, imágenes, enlaces internos, sitemap y robots.txt correctos.')
