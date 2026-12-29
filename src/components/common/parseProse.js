/**
 * Formato de los textos largos guardados en Supabase. Sin JSX, para poder
 * usarse también al compilar y en los tests. La sintaxis está en el README.
 */
export const INLINE_PATTERN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)(?: "(afiliado)")?\)/g
const IMAGE = /^!\[([^\]]+)\]\((\/[^)\s]+)(?: "([^"]+)")?\)$/
const VIDEO = /^!\[([^\]]+)\]\(https:\/\/youtu\.be\/([\w-]+)(?: "(https:\/\/www\.instagram\.com\/[^"\s]+)")?\)$/
const CTA = /^\[([^\]]+)\]\(([^)\s]+) "afiliado"\)$/

/** Texto sin negritas ni enlaces, útil para metadatos y JSON-LD. */
export function plainText(text) {
  return text.replace(INLINE_PATTERN, (_, bold, label) => plainText(bold ?? label))
}

/** Ancla de un título: «¿Qué es?» → «que-es». */
export function headingId(text) {
  return plainText(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function readingMinutes(text) {
  return Math.max(1, Math.round(plainText(text || '').split(/\s+/).length / 220))
}

/** Separa la respuesta inicial del resto, que empieza en el primer «## ». */
export function splitLead(text) {
  const content = text || ''
  const start = content.search(/^## /m)
  return start < 0 ? [content, ''] : [content.slice(0, start), content.slice(start)]
}

const tableCells = (line) => line.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim())

function parseBlock(block) {
  const heading = block.match(/^(#{2,3}) ([^\n]+)$/)
  if (heading) return { type: heading[1].length === 2 ? 'h2' : 'h3', text: heading[2] }
  const cta = block.match(CTA)
  if (cta) return { type: 'cta', label: cta[1], href: cta[2] }
  const image = block.match(IMAGE)
  if (image) return { type: 'image', alt: image[1], src: image[2], caption: image[3] }
  const video = block.match(VIDEO)
  if (video) return { type: 'video', title: video[1], id: video[2], instagram: video[3] }
  const lines = block.split(/\r?\n/)
  if (lines.every((line) => line.startsWith('- '))) return { type: 'ul', items: lines.map((line) => line.slice(2)) }
  if (lines.every((line) => /^\d+\. /.test(line))) return { type: 'ol', items: lines.map((line) => line.replace(/^\d+\. /, '')) }
  if (lines.every((line) => line.startsWith('>'))) return { type: 'aside', blocks: parseProse(lines.map((line) => line.replace(/^> ?/, '')).join('\n')) }
  if (lines.length > 2 && lines.every((line) => line.startsWith('|')) && /^[\s|:-]+$/.test(lines[1])) {
    return { type: 'table', head: tableCells(lines[0]), rows: lines.slice(2).map(tableCells) }
  }
  return { type: 'p', text: block }
}

export function parseProse(text) {
  // El código va aparte: puede llevar líneas en blanco y almohadillas.
  return (text || '').split(/^```\w*\r?\n([\s\S]*?)\r?\n```$/m).flatMap((part, i) => i % 2 ? { type: 'code', text: part } : part
    .replace(/^#{2,3} .+$/gm, '\n$&\n')
    .split(/\r?\n\s*\n/).map((block) => block.trim()).filter(Boolean).map(parseBlock))
}

/** Reúne cada pregunta (###) de «## Preguntas frecuentes…» con su respuesta en un bloque «faq». */
export function groupFaq(blocks) {
  const out = []
  let inFaq = false
  for (const block of blocks) {
    if (block.type === 'h2') inFaq = /^preguntas frecuentes/i.test(block.text)
    const faq = out.at(-1)?.type === 'faq' ? out.at(-1) : null
    if (inFaq && block.type === 'h3') {
      const item = { question: plainText(block.text), blocks: [] }
      if (faq) faq.items.push(item)
      else out.push({ type: 'faq', items: [item] })
    } else if (inFaq && faq && block.type !== 'h2') faq.items.at(-1).blocks.push(block)
    else out.push(block)
  }
  return out
}

/** Preguntas y respuestas en texto plano, para el JSON-LD FAQPage. */
export function extractFaq(text) {
  return groupFaq(parseProse(text)).filter((block) => block.type === 'faq').flatMap((block) => block.items)
    .map(({ question, blocks }) => ({ question, answer: blocks.map((block) => plainText(block.text ?? block.items?.join(' ') ?? '')).join(' ').trim() }))
    .filter((faq) => faq.answer)
}
