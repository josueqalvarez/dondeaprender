import { parseProse } from './parseProse'
import RichText from './RichText'

function Block({ block }) {
  const { type } = block
  if (type === 'ul' || type === 'ol') {
    const List = type
    return <List className={type === 'ul' ? 'bullet-list' : 'number-list'}>{block.items.map((item, i) => <RichText key={i} as="li" text={item} />)}</List>
  }
  if (type === 'table') return <div className="table-wrap"><table className="compare-table">
    <thead><tr>{block.head.map((cell, i) => <th scope="col" key={i}><RichText as="span" text={cell} /></th>)}</tr></thead>
    <tbody>{block.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th scope="row" key={j}><RichText as="span" text={cell} /></th> : <RichText as="td" key={j} text={cell} />)}</tr>)}</tbody>
  </table></div>
  if (type === 'aside') return <aside className="course-callout">{block.blocks.map((child, i) => <Block key={i} block={child} />)}</aside>
  if (type === 'cta') return <p className="affiliate-cta"><a className="button" href={block.href} target="_blank" rel="noopener noreferrer sponsored">{block.label}</a> <small>Enlace de afiliado</small></p>
  return <RichText as={type} text={block.text} />
}

/** Texto largo guardado en Supabase (artículos y descripciones de cursos). */
export default function Prose({ text }) {
  return parseProse(text).map((block, index) => <Block key={index} block={block} />)
}
