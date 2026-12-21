import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CheckCircle2, Search, SlidersHorizontal } from 'lucide-react'
import CourseCard from '../components/courses/CourseCard'
import Breadcrumbs from '../components/common/Breadcrumbs'
import EmptyState from '../components/common/EmptyState'
import Illustration from '../components/common/Illustration'
import RichText from '../components/common/RichText'
import Faq, { faqSchema } from '../components/common/Faq'
import { contentService } from '../services/contentService'
import { usePageMeta } from '../hooks/usePageMeta'
import { coursesPage, images, ogImages } from '../content/editorial'

const breadcrumbs = [{ name: 'Inicio', path: '/' }, { name: 'Cursos', path: '/cursos' }]

export default function Catalog() {
  const [params, setParams] = useSearchParams()
  const allCourses = contentService.getCourses()
  // Las URLs filtradas (?q=, ?categoria=) no se indexan y apuntan al catálogo canónico.
  usePageMeta(coursesPage.meta.title, coursesPage.meta.description, {
    noindex: params.has('q') || params.has('categoria'),
    pageType: 'CollectionPage',
    breadcrumbs,
    image: ogImages.cursos,
    imageAlt: 'Cómo elegir cursos de inteligencia artificial y programación | dondeaprender',
    schema: [faqSchema(coursesPage.faq.items, '/cursos')],
  })
  const [level, setLevel] = useState('Todos')
  const [sort, setSort] = useState('destacados')
  const query = params.get('q') || ''
  const category = params.get('categoria') || 'todos'
  const results = useMemo(() => {
    const term = query.trim().toLocaleLowerCase('es')
    const filtered = allCourses.filter((course) => {
      const categoryName = contentService.getCategory(course.category)?.name || ''
      return (category === 'todos' || course.category === category)
        && (level === 'Todos' || course.level === level)
        && `${course.title} ${course.description} ${categoryName}`.toLocaleLowerCase('es').includes(term)
    })
    if (sort === 'valoracion') filtered.sort((a, b) => b.rating - a.rating)
    if (sort === 'duracion') filtered.sort((a, b) => a.hours - b.hours)
    if (sort === 'titulo') filtered.sort((a, b) => a.title.localeCompare(b.title, 'es'))
    return filtered
  }, [allCourses, query, category, level, sort])

  function updateParam(key, value) {
    const next = new URLSearchParams(params)
    if (!value || value === 'todos') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  return <>
    <section className="page-section"><div className="container">
      <Breadcrumbs items={breadcrumbs} />
      <div className="hero-grid hero-grid-compact page-intro">
        <div><h1>{coursesPage.title}</h1><p>{coursesPage.intro}</p></div>
        <Illustration image={images.cursos} priority className="hero-illustration" />
      </div>
      {allCourses.length ? <>
        <RichText className="disclosure-note" text={coursesPage.disclosure} />
        <h2 className="visually-hidden">Análisis de cursos</h2>
        <div className="catalog-toolbar">
          <div className="filter-chips" aria-label="Filtrar por categoría">
            {[{ slug: 'todos', name: 'Todos' }, ...contentService.getCategories()].map((item) => <button key={item.slug} type="button" className={`chip ${category === item.slug ? 'selected' : ''}`} aria-pressed={category === item.slug} onClick={() => updateParam('categoria', item.slug)}>{item.name}</button>)}
          </div>
          <span className="result-count" aria-live="polite">Mostrando {results.length} {results.length === 1 ? 'curso analizado' : 'cursos analizados'}</span>
        </div>
        <details className="filters-panel">
          <summary><SlidersHorizontal size={16} /> Filtros y ordenamiento</summary>
          <div className="filter-fields">
            <label>Buscar <span className="filter-search"><Search size={16} /><input value={query} onChange={(event) => updateParam('q', event.target.value)} placeholder="Buscar cursos..." /></span></label>
            <label>Nivel <select value={level} onChange={(event) => setLevel(event.target.value)}><option>Todos</option><option>Principiante</option><option>Intermedio</option><option>Avanzado</option></select></label>
            <label>Ordenar por <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="destacados">Destacados</option><option value="valoracion">Mejor valoración</option><option value="duracion">Menor duración</option><option value="titulo">Título</option></select></label>
          </div>
        </details>
        {results.length ? <div className="course-grid">{results.map((course) => <CourseCard key={course.slug} course={course} heading="h3" />)}</div> : <div className="empty-state"><h3>No hay cursos que coincidan</h3><p>Prueba con otros términos o cambia los filtros.</p><button className="button button-secondary" onClick={() => { setParams({}); setLevel('Todos'); setSort('destacados') }}>Limpiar filtros</button></div>}
      </> : <EmptyState heading="h2" title={coursesPage.emptyCatalog.title} text={coursesPage.emptyCatalog.text} />}
    </div></section>

    <section className="section section-muted" aria-labelledby="como-elegir"><div className="container">
      <div className="lead-block"><h2 id="como-elegir">{coursesPage.howTo.title}</h2><p>{coursesPage.howTo.text}</p></div>
      <ol className="steps-grid steps-grid-4">{coursesPage.howTo.items.map((item) => <li className="step-card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol>
    </div></section>

    <section className="section editorial-section" id="criterios" aria-labelledby="criterios-titulo"><div className="container narrow">
      <h2 id="criterios-titulo">{coursesPage.criteria.title}</h2>
      <p>{coursesPage.criteria.text}</p>
      <ul className="check-list">{coursesPage.criteria.items.map((item) => <li key={item}><CheckCircle2 size={18} aria-hidden="true" />{item}</li>)}</ul>
      <p className="callout">{coursesPage.criteria.note}</p>
      <h2>{coursesPage.freeVsPaid.title}</h2>
      {coursesPage.freeVsPaid.paragraphs.map((text) => <RichText key={text} text={text} />)}
    </div></section>

    <Faq title={coursesPage.faq.title} items={coursesPage.faq.items} />
  </>
}
