import { ChevronDown } from 'lucide-react'
import { groupFaq, headingId, parseProse } from './parseProse'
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
  if (type === 'aside') return <aside className={block.blocks.some((child) => child.type === 'cta') ? 'course-callout' : 'key-callout'}>{block.blocks.map((child, i) => <Block key={i} block={child} />)}</aside>
  if (type === 'cta') return <p className="affiliate-cta"><a className="button button-secondary" href={block.href} target="_blank" rel="noopener noreferrer sponsored">{block.label}</a> <small>Curso online</small></p>
  if (type === 'image') return <figure><img src={block.src} alt={block.alt} width="1280" height="720" loading="lazy" />{block.caption && <figcaption>{block.caption}</figcaption>}</figure>
  if (type === 'video') return <figure className="article-video">
    <iframe src={`https://www.youtube-nocookie.com/embed/${block.id}`} title={block.title} loading="lazy" allow="encrypted-media; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
    {block.instagram && <a className="button button-secondary" href={block.instagram} target="_blank" rel="noopener noreferrer">Ver en Instagram</a>}
  </figure>
  if (type === 'code') return <pre tabIndex="0"><code>{block.text}</code></pre>
  if (type === 'faq') return <div className="accordion faq-list">{block.items.map((item) => <details key={item.question}>
    <summary><h3>{item.question}</h3><ChevronDown size={16} aria-hidden="true" /></summary>
    <div className="faq-answer">{item.blocks.map((child, i) => <Block key={i} block={child} />)}</div>
  </details>)}</div>
  if (type === 'h2') return <RichText as="h2" id={headingId(block.text)} text={block.text} />
  return <RichText as={type} text={block.text} />
}

/** Texto largo guardado en Supabase (artículos y descripciones de cursos). */
export default function Prose({ text }) {
  return groupFaq(parseProse(text)).map((block, index) => <Block key={index} block={block} />)
}
