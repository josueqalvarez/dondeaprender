import Link from '../common/Link'
import { ArrowRight, CalendarDays } from 'lucide-react'

export function formatDate(date) {
  return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))
}

export default function ArticleCard({ article, compact = false, heading: Heading = 'h2' }) {
  return <article className={`article-card ${compact ? 'article-compact' : ''}`}>
    {article.image && <Link to={`/blog/${article.slug}`} tabIndex={-1} aria-hidden="true"><img src={article.image} alt="" width="1280" height="720" loading="lazy" /></Link>}
    <div className="article-body">
      <time dateTime={article.date}>{compact && <CalendarDays size={13} />} {formatDate(article.date)}</time>
      <Heading><Link to={`/blog/${article.slug}`}>{article.title}</Link></Heading>
      <p className="clamp">{article.excerpt}</p>
      {compact && <Link className="text-link" to={`/blog/${article.slug}`}>Leer artículo <ArrowRight size={14} /></Link>}
    </div>
  </article>
}
