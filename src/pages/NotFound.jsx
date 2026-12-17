import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Página no encontrada', 'La página solicitada no está disponible.', { noindex: true })
  return <section className="container page-section empty-state not-found"><h1>Página no encontrada</h1><p>La página que buscas no está disponible.</p><Link className="button" to="/">Volver al inicio</Link></section>
}
