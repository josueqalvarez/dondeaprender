import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, ChevronDown, Clock3, Infinity, Laptop, Signal, ThumbsDown, ThumbsUp } from 'lucide-react'
import { contentService } from '../services/contentService'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'
import { isPublished } from '../seo/site'

export default function CourseDetail() {
  const { slug } = useParams()
  const course = contentService.getCourse(slug)
  const category = course && contentService.getCategory(course.category)
  const demo = !isPublished(course)
  const breadcrumbs = course && category ? [
    { name: 'Inicio', path: '/' },
    { name: 'Cursos', path: '/cursos' },
    { name: category.name, path: `/categoria/${category.slug}` },
    { name: course.title, path: `/curso/${course.slug}` },
  ] : undefined
  usePageMeta(course ? `${course.title}${demo ? ' (demostración)' : ''}` : 'Página no encontrada', demo ? `Ficha de demostración${course ? `: ${course.title}` : ''}. Los datos son de ejemplo.` : course.description, { noindex: demo, image: course?.image, breadcrumbs })
  if (!course) return <NotFound />
  const content = contentService.getDetailContent()
  return <div className="container detail-layout">
    <div className="detail-main">
      <nav className="breadcrumbs" aria-label="Ruta de navegación"><Link to="/">Inicio</Link><span>›</span><Link to="/cursos">Cursos</Link><span>›</span><Link to={`/categoria/${category.slug}`}>{category.name}</Link><span>›</span><span aria-current="page">{course.title}</span></nav>
      <h1>{course.title}</h1>
      <img className="detail-image" src={course.image} alt={course.imageAlt} />
      <section className="detail-section"><h2>Descripción</h2>{content.paragraphs.map((text) => <p key={text}>{text}</p>)}</section>
      <section className="detail-section"><h2>Qué aprenderás</h2><ul className="outcomes-grid">{content.outcomes.map((item) => <li key={item}><CheckCircle2 size={18} />{item}</li>)}</ul></section>
      <section className="detail-section"><h2>A quién está dirigido</h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua:</p><ul className="bullet-list">{content.audience.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section className="detail-section"><div className="detail-heading"><h2>Temario</h2><span>{content.modules.length} módulos</span></div><div className="accordion">{content.modules.map((module, index) => <details key={module} open={index === 0 || undefined}><summary><span className="tag">Módulo {index + 1}</span><strong>{module}</strong><ChevronDown size={16} /></summary><p>{content.paragraphs[0]}</p></details>)}</div></section>
      <section className="detail-section"><h2>Ventajas y desventajas</h2><div className="pros-cons">{[[content.pros, 'Ventajas', ThumbsUp], [content.cons, 'Desventajas', ThumbsDown]].map(([items, title, Icon]) => <div key={title}><h3><Icon size={18} /> {title}</h3><ul>{items.map((item) => <li key={item}><span>{title === 'Ventajas' ? '+' : '−'}</span>{item}</li>)}</ul></div>)}</div></section>
    </div>
    <aside className="technical-card"><span className="overline">RESUMEN DEL PROGRAMA</span><h2>Ficha técnica</h2><dl><div><dt><Laptop size={16} /> Modalidad</dt><dd>100% Online</dd></div><div><dt><Signal size={16} /> Nivel</dt><dd>{course.level}</dd></div><div><dt><Clock3 size={16} /> Duración</dt><dd>{course.hours} horas</dd></div><div><dt><Infinity size={16} /> Acceso</dt><dd>De por vida</dd></div></dl>
      {course.affiliateUrl ? <a className="button button-block" href={course.affiliateUrl} target="_blank" rel="noopener noreferrer sponsored">Ver curso →</a> : <p className="availability">Enlace al curso no disponible en esta demostración.</p>}
      <p className="affiliate-note">Información de ejemplo</p>
    </aside>
  </div>
}
