import { Fragment } from 'react'
import { Link } from 'react-router-dom'

const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g

/** Convierte texto con enlaces [texto](destino) en nodos de React. */
export function renderRichText(text) {
  const nodes = []
  let lastIndex = 0
  for (const match of text.matchAll(LINK_PATTERN)) {
    const [whole, label, href] = match
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index))
    if (href.startsWith('/')) nodes.push(<Link key={match.index} to={href}>{label}</Link>)
    else if (href.startsWith('mailto:')) nodes.push(<a key={match.index} href={href}>{label}</a>)
    else nodes.push(<a key={match.index} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)
    lastIndex = match.index + whole.length
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex))
  return nodes.map((node, index) => <Fragment key={index}>{node}</Fragment>)
}

/** Texto plano (sin la sintaxis de enlaces), útil para metadatos y JSON-LD. */
export function plainText(text) {
  return text.replace(LINK_PATTERN, '$1')
}

export default function RichText({ as: Tag = 'p', text, className }) {
  return <Tag className={className}>{renderRichText(text)}</Tag>
}
