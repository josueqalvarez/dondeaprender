import { Link } from 'react-router-dom'
import { ArrowRight, Clock3 } from 'lucide-react'
import { formatPrice } from './formatPrice'

export default function CourseCard({ course, variant = 'standard', heading: Heading = 'h2' }) {
  const padded = variant === 'padded'
  const price = formatPrice(course.price, course.currency)
  const hasHours = course.hours != null
  return <article className={`course-card ${padded ? 'course-card-padded' : ''}`}>
    {course.image && <Link to={`/curso/${course.slug}`} tabIndex={-1} aria-hidden="true"><img src={course.image} alt="" loading="lazy" /></Link>}
    <div className="course-card-body">
      <div className="card-topline">{course.categoryName && <span className="tag">{course.categoryName}</span>}<span>{padded ? course.level : course.provider}</span></div>
      <Heading><Link to={`/curso/${course.slug}`}>{course.title}</Link></Heading>
      <p className="clamp">{course.summary}</p>
      <div className="course-meta">
        {padded ? <>{hasHours && <span><Clock3 size={14} /> {course.hours} horas</span>}{price && <strong>{price}</strong>}</> : <>{hasHours && <span><Clock3 size={14} /> {course.hours}h</span>}{course.level && <span>{course.level}</span>}</>}
        {!padded && <Link className="button button-small" to={`/curso/${course.slug}`}>Ver análisis</Link>}
      </div>
      {padded && <Link className="button button-block button-small" to={`/curso/${course.slug}`}>Ver análisis <ArrowRight size={15} /></Link>}
    </div>
  </article>
}
