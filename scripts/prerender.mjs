// Prerenderizado estático: genera un HTML completo (contenido + metadatos)
// para cada ruta conocida, de modo que los buscadores y los sistemas de IA
// reciban el contenido principal sin depender de JavaScript.
// Se ejecuta después de `vite build` y `vite build --ssr` (ver package.json).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const template = await readFile(join(dist, 'index.html'), 'utf8')
const { render, routes } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

const escapeAttr = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

function page(url, { prerenderedPath = url } = {}) {
  const { html, head } = render(url)
  if (!head) throw new Error(`La ruta ${url} no generó metadatos`)
  const rootAttr = prerenderedPath ? ` data-prerendered-path="${escapeAttr(prerenderedPath)}"` : ''
  return template
    // Con función, para que un «$» del contenido no se interprete como patrón.
    .replace('<!--app-head-->', () => head)
    .replace('<div id="root"><!--app-html--></div>', () => `<div id="root"${rootAttr}>${html}</div>`)
}

let count = 0
for (const route of routes) {
  const decoded = decodeURIComponent(route)
  const file = decoded === '/' ? join(dist, 'index.html') : join(dist, decoded, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page(route, { prerenderedPath: decoded }))
  count += 1
}

// Página 404 estática (para servidores que permitan una página de error personalizada).
await writeFile(join(dist, '404.html'), page('/404', { prerenderedPath: '' }))

await rm(ssrDir, { recursive: true, force: true })
console.log(`Prerenderizadas ${count} rutas + 404.html`)
