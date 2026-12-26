import Link from '../components/common/Link'
import { usePageMeta } from '../hooks/usePageMeta'
import { notFound } from '../content/editorial'

export default function NotFound() {
  usePageMeta(notFound.title, 'La página solicitada no existe o ha cambiado de dirección.', { noindex: true })
  return <section className="container page-section empty-state not-found">
    <h1>{notFound.title}</h1>
    <p>{notFound.text}</p>
    <nav aria-label="Secciones principales" className="not-found-links">{notFound.links.map((link, index) => <Link key={link.to} className={index === 0 ? 'button' : 'button button-secondary'} to={link.to}>{link.label}</Link>)}</nav>
  </section>
}
