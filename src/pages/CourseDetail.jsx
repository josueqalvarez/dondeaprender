import { useParams } from 'react-router-dom'
import { Building2, CheckCircle2, Clock3, Signal, Tag, ThumbsDown, ThumbsUp } from 'lucide-react'
import Breadcrumbs from '../components/common/Breadcrumbs'
import Loading from '../components/common/Loading'
import Prose from '../components/common/Prose'
import { formatPrice } from '../components/courses/formatPrice'
import { useContent } from '../hooks/useContent'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'
import { isPublished } from '../seo/site'

export default function CourseDetail() {
  const { slug } = useParams()
  const { categories, courses, loading } = useContent()
  const course = courses.find((item) => item.slug === slug)
  const category = course && categories.find((item) => item.slug === course.category)
  const breadcrumbs = course ? [
    { name: 'Inicio', path: '/' },
    { name: 'Cursos', path: '/cursos' },
    ...(category ? [{ name: category.name, path: `/categoria/${category.slug}` }] : []),
    { name: course.title, path: `/curso/${course.slug}` },
  ] : undefined
  usePageMeta(course ? course.meta_title || course.title : loading ? 'Cargando…' : 'Página no encontrada', course?.meta_description || course?.summary, { noindex: !isPublished(course), image: course?.image, breadcrumbs })
  if (!course && loading) return <Loading />
  if (!course) return <NotFound />
  const price = formatPrice(course.price, course.currency)
  return <div className="container detail-layout">
    <div className="detail-main">
      <Breadcrumbs items={breadcrumbs} />
      <h1>{course.title}</h1>
      {course.image && <img className="detail-image" src={course.image} alt="" />}
      <section className="detail-section"><h2>Descripción</h2><Prose text={course.description} /></section>
      {course.outcomes?.length > 0 && <section className="detail-section"><h2>Qué aprenderás</h2><ul className="outcomes-grid">{course.outcomes.map((item) => <li key={item}><CheckCircle2 size={18} />{item}</li>)}</ul></section>}
      {course.audience?.length > 0 && <section className="detail-section"><h2>A quién está dirigido</h2><ul className="bullet-list">{course.audience.map((item) => <li key={item}>{item}</li>)}</ul></section>}
      {course.modules?.length > 0 && <section className="detail-section"><div className="detail-heading"><h2>Temario</h2><span>{course.modules.length} módulos</span></div><ul className="bullet-list">{course.modules.map((module) => <li key={module}>{module}</li>)}</ul></section>}
      {course.pros?.length > 0 && course.cons?.length > 0 && <section className="detail-section"><h2>Ventajas y desventajas</h2><div className="pros-cons">{[[course.pros, 'Ventajas', ThumbsUp], [course.cons, 'Desventajas', ThumbsDown]].map(([items, title, Icon]) => <div key={title}><h3><Icon size={18} /> {title}</h3><ul>{items.map((item) => <li key={item}><span>{title === 'Ventajas' ? '+' : '−'}</span>{item}</li>)}</ul></div>)}</div></section>}
    </div>
    <aside className="technical-card"><span className="overline">RESUMEN DEL PROGRAMA</span><h2>Ficha técnica</h2><dl>
        {course.provider && <div><dt><Building2 size={16} /> Plataforma</dt><dd>{course.provider}</dd></div>}
        {course.level && <div><dt><Signal size={16} /> Nivel</dt><dd>{course.level}</dd></div>}
        {course.hours != null && <div><dt><Clock3 size={16} /> Duración</dt><dd>{course.hours} horas</dd></div>}
        {price && <div><dt><Tag size={16} /> Precio</dt><dd>{price}</dd></div>}
      </dl>
      {course.affiliateUrl ? <a className="button button-block" href={course.affiliateUrl} target="_blank" rel="noopener noreferrer sponsored">Ver curso →</a> : <p className="availability">Enlace al curso no disponible.</p>}
    </aside>
  </div>
}
