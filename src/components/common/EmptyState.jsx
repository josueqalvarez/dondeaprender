import Link from './Link'
import { ArrowRight } from 'lucide-react'

/** Estado vacío para listados sin contenido publicado. */
export default function EmptyState({ title, text, cta, heading: Heading = 'h3' }) {
  return <div className="empty-state empty-state-soft">
    <Heading>{title}</Heading>
    <p>{text}</p>
    {cta && <Link className="button button-secondary" to={cta.to}>{cta.label} <ArrowRight size={15} /></Link>}
  </div>
}
