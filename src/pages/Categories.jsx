import Link from '../components/common/Link'
import { ArrowRight } from 'lucide-react'
import { useCategories } from '../hooks/useCategories'
import { usePageMeta } from '../hooks/usePageMeta'
import Breadcrumbs from '../components/common/Breadcrumbs'
import EmptyState from '../components/common/EmptyState'
import Illustration from '../components/common/Illustration'
import RichText from '../components/common/RichText'
import { categoriesPage, categoryGuides, images, ogImages } from '../content/editorial'

const breadcrumbs = [{ name: 'Inicio', path: '/' }, { name: 'Categorías', path: '/categorias' }]

export default function Categories() {
  usePageMeta(categoriesPage.meta.title, categoriesPage.meta.description, { pageType: 'CollectionPage', breadcrumbs, image: ogImages.categorias, imageAlt: 'Temas para aprender en internet | dondeaprender' })
  const { categories, loading, error } = useCategories()
  return <>
    <section className="page-section"><div className="container">
      <Breadcrumbs items={breadcrumbs} />
      <div className="hero-grid hero-grid-compact page-intro">
        <div><h1>{categoriesPage.title}</h1><p>{categoriesPage.intro}</p></div>
        <Illustration image={images.categorias} priority className="hero-illustration" />
      </div>
      {!categories.length && <EmptyState heading="h2" {...categoriesPage.empty} />}
      <div className="article-grid blog-grid">{categories.map((category) => {
        const guide = categoryGuides[category.slug]
        return <article className="article-card" key={category.slug}>
          {(guide || category.image) && <Link to={`/categoria/${category.slug}`} tabIndex={-1} aria-hidden="true" className="card-illustration">
            {guide ? <Illustration image={guide.image} decorative /> : <img src={category.image} alt="" loading="lazy" />}
          </Link>}
          <div className="article-body">
            <h2><Link to={`/categoria/${category.slug}`}>{guide?.name || category.name}</Link></h2>
            <p>{guide?.summary || category.description}</p>
            <Link className="text-link card-cta" to={`/categoria/${category.slug}`} aria-label={`Ver la guía de ${(guide?.name || category.name).toLocaleLowerCase('es')}`}>Ver la guía <ArrowRight size={15} /></Link>
          </div>
        </article>
      })}</div>
    </div></section>

    <section className="section section-muted" aria-labelledby="por-cual-empezar"><div className="container">
      <div className="lead-block"><h2 id="por-cual-empezar">{categoriesPage.compare.title}</h2><p>{categoriesPage.compare.text}</p></div>
      <div className="table-wrap"><table className="compare-table">
        <caption>{categoriesPage.compare.caption}</caption>
        <thead><tr>{categoriesPage.compare.headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead>
        <tbody>{categoriesPage.compare.rows.map(([goal, start, why]) => <tr key={goal}><th scope="row">{goal}</th><td><strong>{start}</strong></td><td>{why}</td></tr>)}</tbody>
      </table></div>
    </div></section>

    <section className="section editorial-section" aria-labelledby="relacion"><div className="container narrow">
      <h2 id="relacion">{categoriesPage.relation.title}</h2>
      {categoriesPage.relation.paragraphs.map((text) => <RichText key={text} text={text} />)}
      <RichText className="callout" text={categoriesPage.next} />
    </div></section>
  </>
}
