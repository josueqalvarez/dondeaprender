import { Link } from 'react-router-dom'
import { ArrowRight, Clock3, Star } from 'lucide-react'
import { contentService } from '../../services/contentService'
import { isPublished } from '../../seo/site'

export default function CourseCard({ course, variant = 'standard', heading: Heading = 'h2' }) {
  const category = contentService.getCategory(course.category)
  return <article className={`course-card ${variant === 'padded' ? 'course-card-padded' : ''}`}>
    <Link to={`/curso/${course.slug}`} tabIndex={-1} aria-hidden="true"><img src={course.image} alt="" loading="lazy" /></Link>
    <div className="course-card-body">
      <div className="card-topline"><span className="tag">{category.name}</span>{variant === 'padded' ? <span>{course.level}</span> : <span className="rating"><Star size={14} /> {course.rating}</span>}</div>
      {!isPublished(course) && <p>Datos de demostración</p>}
      <Heading><Link to={`/curso/${course.slug}`}>{course.title}</Link></Heading>
      <p className="clamp">{course.description}</p>
      <div className="course-meta">
        {variant === 'padded' ? <><span className="rating"><Star size={14} /> {course.rating} / 5</span><span><Clock3 size={14} /> {course.hours} horas</span><strong>{course.price} €</strong></> : <><span><Clock3 size={14} /> {course.hours}h</span><span>{course.level}</span></>}
        {variant !== 'padded' && <Link className="button button-small" to={`/curso/${course.slug}`}>Ver análisis</Link>}
      </div>
      {variant === 'padded' && <Link className="button button-block button-small" to={`/curso/${course.slug}`}>Ver análisis <ArrowRight size={15} /></Link>}
    </div>
  </article>
}
