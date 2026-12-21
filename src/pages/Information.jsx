import { useParams } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import Breadcrumbs from '../components/common/Breadcrumbs'
import Illustration from '../components/common/Illustration'
import RichText from '../components/common/RichText'
import { informationPages, LAST_UPDATED } from '../content/editorial'
import { organizationNode } from '../seo/head'
import NotFound from './NotFound'

export default function Information() {
  const { slug } = useParams()
  const page = informationPages[slug]
  const path = `/informacion/${slug}`
  const breadcrumbs = page ? [{ name: 'Inicio', path: '/' }, { name: page.label, path }] : undefined
  usePageMeta(page?.meta.title || 'Página no encontrada', page?.meta.description, {
    noindex: !page,
    fullTitle: Boolean(page?.meta.fullTitle),
    pageType: page?.pageType || 'WebPage',
    breadcrumbs,
    image: page?.og,
    dateModified: page ? LAST_UPDATED.iso : undefined,
    // La página "Sobre nosotros" describe la organización; el resto la referencia.
    schema: page?.pageType === 'AboutPage' ? [organizationNode()] : [],
  })
  if (!page) return <NotFound />
  return <article className="container page-section information-page">
    <Breadcrumbs items={breadcrumbs} />
    <header className={page.image ? 'hero-grid hero-grid-compact information-header' : 'information-header'}>
      <div><h1>{page.title}</h1><p className="information-intro">{page.intro}</p></div>
      {page.image && <Illustration image={page.image} priority className="hero-illustration" />}
    </header>
    {page.sections.map((section) => <section className="information-section" key={section.heading}>
      <h2>{section.heading}</h2>
      {section.paragraphs?.map((text) => <RichText key={text} text={text} />)}
      {section.list && <ul className="bullet-list">{section.list.map((item) => <RichText as="li" key={item} text={item} />)}</ul>}
      {section.paragraphsAfter?.map((text) => <RichText key={text} text={text} />)}
    </section>)}
    <p className="last-updated">Última actualización: <time dateTime={LAST_UPDATED.iso}>{LAST_UPDATED.label}</time></p>
    {page.legal && <p className="legal-note">Este texto describe la situación real del sitio a la fecha indicada. Si tienes dudas sobre su contenido, escríbenos a <a href="mailto:contacto@dondeaprender.com">contacto@dondeaprender.com</a>.</p>}
  </article>
}
