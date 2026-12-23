import RichText from './RichText'

/**
 * Texto largo guardado en Supabase. Los bloques se separan con una línea en
 * blanco y admiten «## » y «### » (títulos), «- » (listas) y [texto](enlace).
 */
export default function Prose({ text }) {
  return (text || '').split(/\r?\n\s*\n/).map((block) => block.trim()).filter(Boolean).map((block, index) => {
    if (/^### [^\n]+$/.test(block)) return <RichText key={index} as="h3" text={block.slice(4)} />
    if (/^## [^\n]+$/.test(block)) return <RichText key={index} as="h2" text={block.slice(3)} />
    const lines = block.split(/\r?\n/)
    if (lines.every((line) => line.startsWith('- '))) return <ul key={index} className="bullet-list">{lines.map((line, i) => <RichText key={i} as="li" text={line.slice(2)} />)}</ul>
    return <RichText key={index} text={block} />
  })
}
