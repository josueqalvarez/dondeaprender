import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import CourseCard from '../components/courses/CourseCard'
import { contentService } from '../services/contentService'
import { usePageMeta } from '../hooks/usePageMeta'
import { isPublished } from '../seo/site'

export default function Catalog() {
  const [params, setParams] = useSearchParams()
  const hasPublished = contentService.getCourses().some(isPublished)
  usePageMeta('Catálogo de cursos', hasPublished ? 'Explora el catálogo de cursos de inteligencia artificial y programación.' : 'Explora el catálogo de demostración de cursos de inteligencia artificial y programación.', { noindex: params.has('q') || params.has('categoria') || !hasPublished })
  const [level, setLevel] = useState('Todos')
  const [sort, setSort] = useState('destacados')
  const query = params.get('q') || ''
  const category = params.get('categoria') || 'todos'
  const results = useMemo(() => {
    const term = query.trim().toLocaleLowerCase('es')
    const filtered = contentService.getCourses().filter((course) => {
      const categoryName = contentService.getCategory(course.category).name
      return (category === 'todos' || course.category === category)
        && (level === 'Todos' || course.level === level)
        && `${course.title} ${course.description} ${categoryName}`.toLocaleLowerCase('es').includes(term)
    })
    if (sort === 'valoracion') filtered.sort((a, b) => b.rating - a.rating)
    if (sort === 'duracion') filtered.sort((a, b) => a.hours - b.hours)
    if (sort === 'titulo') filtered.sort((a, b) => a.title.localeCompare(b.title, 'es'))
    return filtered
  }, [query, category, level, sort])

  function updateParam(key, value) {
    const next = new URLSearchParams(params)
    if (!value || value === 'todos') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  return <section className="page-section"><div className="container">
    <div className="page-intro"><h1>Catálogo de cursos</h1><p>{hasPublished ? 'Explora cursos de inteligencia artificial y programación.' : 'Los cursos de este catálogo son ejemplos de demostración.'}</p></div>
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
    {results.length ? <div className="course-grid">{results.map((course) => <CourseCard key={course.slug} course={course} />)}</div> : <div className="empty-state"><h2>No hay cursos disponibles</h2><p>Prueba con otros términos o cambia los filtros.</p><button className="button button-secondary" onClick={() => { setParams({}); setLevel('Todos'); setSort('destacados') }}>Limpiar filtros</button></div>}
  </div></section>
}
