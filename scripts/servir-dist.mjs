// Servidor estático mínimo para revisar dist/ como lo sirve Render:
// 1) archivo existente, 2) carpeta/index.html (solo con barra final), 3) regla de
// reescritura /* -> /index.html (responde 200). Con --404 responde 404.html
// con estado 404 en el paso 3, para simular la configuración recomendada.
// Las respuestas se comprimen con gzip para medir rendimiento de forma realista.
// Uso: node scripts/servir-dist.mjs [puerto] [--404]
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const port = Number(process.argv.find((arg) => /^\d+$/.test(arg)) || 4173)
const real404 = process.argv.includes('--404')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' }

async function isFile(path) { try { return (await stat(path)).isFile() } catch { return false } }

createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
  const safe = normalize(pathname).replace(/^(\.\.[/\\])+/, '')
  const candidates = [join(dist, safe), ...(pathname.endsWith('/') ? [join(dist, safe, 'index.html')] : [])]
  let file = null
  for (const candidate of candidates) if (candidate.startsWith(dist) && await isFile(candidate)) { file = candidate; break }
  let status = 200
  if (!file) { file = real404 ? join(dist, '404.html') : join(dist, 'index.html'); status = real404 ? 404 : 200 }
  // Compresión gzip, como hacen Render y Cloudflare en producción.
  let body = await readFile(file)
  const headers = { 'content-type': types[extname(file)] || 'application/octet-stream', 'cache-control': file.includes('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache' }
  if (/gzip/.test(req.headers['accept-encoding'] || '') && !/\.png$/.test(file)) { body = gzipSync(body); headers['content-encoding'] = 'gzip' }
  res.writeHead(status, headers)
  res.end(body)
}).listen(port, '0.0.0.0', () => console.log(`dist/ en http://localhost:${port}${real404 ? ' (404 reales)' : ''}`))
