import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { INLINE_PATTERN } from './parseProse'

/** Convierte **negritas** y enlaces [texto](destino) en nodos de React. */
export function renderRichText(text) {
  const nodes = []
  let lastIndex = 0
  for (const match of text.matchAll(INLINE_PATTERN)) {
    const [whole, bold, label, href, affiliate] = match
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index))
    if (bold) nodes.push(<strong>{renderRichText(bold)}</strong>)
    else if (affiliate) nodes.push(<><a href={href} target="_blank" rel="noopener noreferrer sponsored">{renderRichText(label)}</a> <small>(enlace de afiliado)</small></>)
    else if (href.startsWith('/')) nodes.push(<Link to={href}>{renderRichText(label)}</Link>)
    else if (href.startsWith('mailto:')) nodes.push(<a href={href}>{renderRichText(label)}</a>)
    else nodes.push(<a href={href} target="_blank" rel="noopener noreferrer">{renderRichText(label)}</a>)
    lastIndex = match.index + whole.length
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex))
  return nodes.map((node, index) => <Fragment key={index}>{node}</Fragment>)
}

export default function RichText({ as: Tag = 'p', text, className }) {
  return <Tag className={className}>{renderRichText(text)}</Tag>
}
