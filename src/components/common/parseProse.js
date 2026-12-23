/**
 * Formato de los textos largos guardados en Supabase. Sin JSX, para poder
 * usarse también al compilar y en los tests. La sintaxis está en el README.
 */
export const INLINE_PATTERN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)(?: "(afiliado)")?\)/g
const AFFILIATE_LINK = /\]\([^)\s]+ "afiliado"\)/
const CTA = /^\[([^\]]+)\]\(([^)\s]+) "afiliado"\)$/

/** Texto sin negritas ni enlaces, útil para metadatos y JSON-LD. */
export function plainText(text) {
  return text.replace(INLINE_PATTERN, (_, bold, label) => plainText(bold ?? label))
}

export function hasAffiliateLinks(text) {
  return AFFILIATE_LINK.test(text || '')
}

const tableCells = (line) => line.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim())

function parseBlock(block) {
  const heading = block.match(/^(#{2,3}) ([^\n]+)$/)
  if (heading) return { type: heading[1].length === 2 ? 'h2' : 'h3', text: heading[2] }
  const cta = block.match(CTA)
  if (cta) return { type: 'cta', label: cta[1], href: cta[2] }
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
  return (text || '')
    .replace(/^#{2,3} .+$/gm, '\n$&\n')
    .split(/\r?\n\s*\n/).map((block) => block.trim()).filter(Boolean).map(parseBlock)
}

/** Preguntas (###) y respuestas de la sección «## Preguntas frecuentes…». */
export function extractFaq(text) {
  const faqs = []
  let inFaq = false
  for (const block of parseProse(text)) {
    if (block.type === 'h2') inFaq = /^preguntas frecuentes/i.test(block.text)
    else if (inFaq && block.type === 'h3') faqs.push({ question: plainText(block.text), answer: '' })
    else if (inFaq && faqs.length) {
      const answer = plainText(block.text ?? block.items?.join(' ') ?? '')
      faqs.at(-1).answer = `${faqs.at(-1).answer} ${answer}`.trim()
    }
  }
  return faqs.filter((faq) => faq.answer)
}
