import { useParams } from 'react-router-dom'
import { footerLinks } from '../components/layout/Footer'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

export default function Information() {
  const { slug } = useParams()
  const item = footerLinks.find(([, key]) => key === slug)
  usePageMeta(item?.[0] || 'Página no encontrada', `${item?.[0] || 'Página informativa'}: contenido de demostración pendiente de publicación.`, { noindex: true })
  if (!item) return <NotFound />
  return <section className="container page-section information-page"><h1>{item[0]}</h1><p>Contenido de ejemplo pendiente de publicación.</p><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p></section>
}
