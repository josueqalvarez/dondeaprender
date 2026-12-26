import { useParams } from 'react-router-dom'
import Link from '../components/common/Link'
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react'
import CourseCard from '../components/courses/CourseCard'
import ArticleCard from '../components/blog/ArticleCard'
import SectionHeading from '../components/common/SectionHeading'
import Breadcrumbs from '../components/common/Breadcrumbs'
import EmptyState from '../components/common/EmptyState'
import Loading from '../components/common/Loading'
import Illustration from '../components/common/Illustration'
import RichText from '../components/common/RichText'
import Faq, { faqSchema } from '../components/common/Faq'
import { useContent } from '../hooks/useContent'
import { usePageMeta } from '../hooks/usePageMeta'
import { categoryGuides, coursesPage } from '../content/editorial'
import NotFound from './NotFound'

export default function Category() {
  const { slug } = useParams()
  const content = useContent()
  const { categories, loading } = content
  const category = categories.find((item) => item.slug === slug)
  const guide = category && categoryGuides[slug]
  const path = `/categoria/${slug}`
  const breadcrumbs = category ? [{ name: 'Inicio', path: '/' }, { name: 'Categorías', path: '/categorias' }, { name: guide?.name || category.name, path }] : undefined
  usePageMeta(
    guide?.meta.title || category?.name || (loading ? 'Cargando…' : 'Página no encontrada'),
    guide?.meta.description || category?.description,
    { noindex: !category || !guide, pageType: 'CollectionPage', breadcrumbs, image: guide?.og, imageAlt: guide ? `${guide.title} | dondeaprender` : undefined, schema: guide ? [faqSchema(guide.faq, path)] : [] },
  )
  if (!category && loading) return <Loading />
  if (!category) return <NotFound />
  const courses = content.courses.filter((course) => course.category === slug)
  const articles = content.articles.filter((article) => article.category === slug)
  const name = guide?.name || category.name
  // Sin cursos, los artículos son lo más útil del tema: suben junto a la definición.
  const articlesFirst = guide && articles.length > 0 && !courses.length
  const articlesSection = <section className={`section ${courses.length ? 'section-muted' : ''}`}><div className="container">
    <SectionHeading title={guide?.articlesTitle || 'Artículos relacionados'} description="Explicaciones y guías del blog sobre este tema." to={articles.length ? '/blog' : undefined} linkText="Ir al blog" />
    {articles.length ? <div className="related-grid">{articles.map((article) => <ArticleCard key={article.slug} article={article} compact heading="h3" />)}</div> : <EmptyState title="Pronto publicaremos artículos sobre este tema" text="Mientras tanto, la ruta de aprendizaje y los recursos de esta página te ayudarán a dar los primeros pasos." />}
  </div></section>

  return <>
    <section className="category-hero"><div className="container">
      <Breadcrumbs items={breadcrumbs} />
      <div className="hero-grid hero-grid-compact">
        <div>
          <span className="eyebrow purple"><Sparkles size={14} /> Guía para empezar</span>
          <h1>{guide?.title || category.name}</h1>
          <p>{guide?.intro || category.description}</p>
          <div className="button-row">
            {guide && <a className="button" href="#ruta">Ver la ruta de aprendizaje <ArrowRight size={16} /></a>}
            {courses.length || !guide ? <a className="button button-secondary" href="#cursos">Cursos de {name.toLocaleLowerCase('es')}</a> : <a className="button button-secondary" href="#recursos">Recursos gratuitos</a>}
          </div>
        </div>
        {guide && <Illustration image={guide.image} priority className="hero-illustration" />}
      </div>
    </div></section>

    {guide && <>
      <section className="section editorial-section" aria-labelledby="definicion"><div className="container narrow">
        <h2 id="definicion">{guide.definition.title}</h2>
        {guide.definition.paragraphs.map((text) => <RichText key={text} text={text} />)}
      </div></section>

      {articlesFirst && articlesSection}

      <section className="section section-muted" aria-labelledby="conceptos"><div className="container">
        <div className="lead-block"><h2 id="conceptos">{guide.concepts.title}</h2></div>
        <dl className="concept-grid">{guide.concepts.items.map((item) => <div className="concept-card" key={item.term}><dt>{item.term}</dt><dd>{item.text}</dd></div>)}</dl>
      </div></section>

      {guide.languages && <section className="section" aria-labelledby="lenguajes"><div className="container">
        <div className="lead-block"><h2 id="lenguajes">{guide.languages.title}</h2><p>{guide.languages.text}</p></div>
        <ul className="feature-grid">{guide.languages.items.map((item) => <li className="feature-card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>
        <RichText className="source-note" text={guide.languages.note} />
      </div></section>}

      <section className={`section ${guide.languages ? 'section-muted' : ''}`} id="ruta" aria-labelledby="ruta-titulo"><div className="container">
        <div className="lead-block"><h2 id="ruta-titulo">{guide.path.title}</h2><p>{guide.path.text}</p></div>
        <ol className="steps-grid steps-grid-4">{guide.path.steps.map((step) => <li className="step-card" key={step.title}><h3>{step.title}</h3><RichText text={step.text} /></li>)}</ol>
      </div></section>

      {guide.goals && <section className="section section-muted" aria-labelledby="objetivos"><div className="container">
        <div className="lead-block"><h2 id="objetivos">{guide.goals.title}</h2></div>
        <ul className="feature-grid">{guide.goals.items.map((item) => <li className="feature-card" key={item.title}><Illustration image={item.image} decorative className="card-photo" /><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>
      </div></section>}
    </>}

    {(courses.length > 0 || !guide) && <section className="section" id="cursos"><div className="container">
      <div className="section-heading"><div><h2>{guide?.coursesTitle || `Cursos de ${name}`}</h2><p>{guide?.coursesText || 'Explora los cursos de esta categoría.'}</p></div>{courses.length > 0 && <span className="subtle-badge">{courses.length} {courses.length === 1 ? 'curso' : 'cursos'}</span>}</div>
      {courses.length ? <>
        <RichText className="disclosure-note" text={coursesPage.disclosure} />
        <div className="course-grid">{courses.map((course) => <CourseCard key={course.slug} course={course} variant="padded" heading="h3" />)}</div>
        <Link className="text-link category-more" to={`/cursos?categoria=${slug}`}>Ver todos los cursos de {name.toLocaleLowerCase('es')} <ArrowRight size={15} /></Link>
      </> : <EmptyState title={`Todavía no hay análisis de cursos de ${name.toLocaleLowerCase('es')}`} text="Estamos preparando los primeros. Mientras tanto, consulta nuestra guía para comparar cualquier curso con criterios claros." cta={{ label: 'Cómo elegir un curso', to: '/cursos' }} />}
    </div></section>}

    {!articlesFirst && articlesSection}

    {guide && <section className="section editorial-section" aria-labelledby="recursos"><div className="container narrow">
      <h2 id="recursos">{guide.resources.title}</h2>
      <p>{guide.resources.text}</p>
      <ul className="resource-list">{guide.resources.items.map((item) => <li key={item.href}>
        <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label} <ExternalLink size={14} aria-hidden="true" /><span className="visually-hidden"> (se abre en una pestaña nueva)</span></a>
        <p>{item.text}</p>
      </li>)}</ul>
    </div></section>}

    {guide && <Faq title={`Preguntas frecuentes sobre ${name.toLocaleLowerCase('es')}`} items={guide.faq} />}
  </>
}
